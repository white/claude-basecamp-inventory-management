<template>
  <div class="restocking">
    <div class="page-header">
      <h2>{{ t('restocking.title') }}</h2>
      <p>{{ t('restocking.description') }}</p>
    </div>

    <div v-if="loading" class="loading">{{ t('common.loading') }}</div>
    <div v-else-if="error && !submitted" class="error">{{ error }}</div>

    <!-- Success card shown after order is placed -->
    <div v-else-if="submitted && submittedOrder" class="card success-card">
      <div class="success-header">
        <div class="success-icon-wrap">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div>
          <h3 class="success-title">{{ t('restocking.successTitle') }}</h3>
          <p class="success-subtitle">{{ t('restocking.successMessage') }}</p>
        </div>
      </div>

      <div class="success-details">
        <div class="success-row">
          <span class="success-label">Order ID</span>
          <span class="success-value mono">{{ submittedOrder.order_id }}</span>
        </div>
        <div class="success-row">
          <span class="success-label">{{ t('restocking.table.estimatedCost') }}</span>
          <span class="success-value">{{ currencySymbol }}{{ submittedOrder.total_cost.toLocaleString() }}</span>
        </div>
        <div class="success-row">
          <span class="success-label">{{ t('restocking.leadTime', { days: submittedOrder.lead_time_days }) }}</span>
          <span class="success-value">{{ formatDate(submittedOrder.expected_delivery) }}</span>
        </div>
      </div>

      <button class="btn-primary" @click="resetForm">
        {{ t('restocking.placeAnother') }}
      </button>
    </div>

    <!-- Main view: budget + recommendations -->
    <div v-else>
      <!-- Budget card -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">{{ t('restocking.budgetLabel') }}</h3>
        </div>

        <div class="budget-amount">
          {{ currencySymbol }}{{ budget.toLocaleString() }}
        </div>

        <div class="slider-wrap">
          <input
            type="range"
            class="budget-slider"
            min="10000"
            max="1000000"
            step="10000"
            v-model.number="budget"
          />
          <div class="slider-ticks">
            <span>$10K</span>
            <span>$1M</span>
          </div>
        </div>
      </div>

      <!-- Recommendations card -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">{{ t('restocking.recommendedItems') }}</h3>
          <!-- Badge showing how many items fit within budget -->
          <span class="budget-badge">
            {{ t('restocking.withinBudget', { count: includedItems.length, total: recommendations.length }) }}
          </span>
        </div>

        <div v-if="recommendations.length === 0" class="no-data">
          {{ t('restocking.noItems') }}
        </div>

        <div v-else class="table-container">
          <table class="reco-table">
            <thead>
              <tr>
                <th>{{ t('restocking.table.sku') }}</th>
                <th>{{ t('restocking.table.itemName') }}</th>
                <th>{{ t('restocking.table.forecast') }}</th>
                <th>{{ t('restocking.table.trend') }}</th>
                <th>{{ t('restocking.table.quantity') }}</th>
                <th>{{ t('restocking.table.unitCost') }}</th>
                <th>{{ t('restocking.table.estimatedCost') }}</th>
              </tr>
            </thead>
            <tbody>
              <!-- Included rows: full opacity -->
              <tr
                v-for="item in includedItems"
                :key="item.item_sku"
                class="row-included"
              >
                <td class="mono">{{ item.item_sku }}</td>
                <td>{{ item.item_name }}</td>
                <td>{{ item.forecasted_demand.toLocaleString() }}</td>
                <td>
                  <span :class="['badge', item.demand_trend]">
                    {{ item.demand_trend }}
                  </span>
                </td>
                <td>{{ item.recommended_quantity.toLocaleString() }}</td>
                <td>{{ currencySymbol }}{{ item.unit_cost.toLocaleString() }}</td>
                <td>
                  <strong>{{ currencySymbol }}{{ item.estimated_cost.toLocaleString() }}</strong>
                </td>
              </tr>

              <!-- Excluded rows: dimmed with "Out of budget" label -->
              <tr
                v-for="item in excludedItems"
                :key="item.item_sku"
                class="row-excluded"
              >
                <td class="mono">{{ item.item_sku }}</td>
                <td>{{ item.item_name }}</td>
                <td>{{ item.forecasted_demand.toLocaleString() }}</td>
                <td>
                  <span :class="['badge', item.demand_trend]">
                    {{ item.demand_trend }}
                  </span>
                </td>
                <td>{{ item.recommended_quantity.toLocaleString() }}</td>
                <td>{{ currencySymbol }}{{ item.unit_cost.toLocaleString() }}</td>
                <!-- Show "Out of budget" badge instead of cost for excluded items -->
                <td class="excluded-cost-cell">
                  <span class="badge out-of-budget">{{ t('restocking.outOfBudget') }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Footer bar with total and action button -->
        <div class="order-footer">
          <div class="total-label">
            Total: <strong>{{ currencySymbol }}{{ totalCost.toLocaleString() }}</strong>
          </div>
          <button
            class="btn-primary"
            :disabled="includedItems.length === 0 || submitting"
            @click="placeOrder"
          >
            <span v-if="submitting">{{ t('restocking.placing') }}</span>
            <span v-else>{{ t('restocking.placeOrder') }}</span>
          </button>
        </div>

        <!-- Inline error when submission fails -->
        <div v-if="error && !loading" class="error" style="margin-top: 0.75rem;">
          {{ error }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { api } from '../api'
import { useI18n } from '../composables/useI18n'

export default {
  name: 'Restocking',
  setup() {
    const { t, currentCurrency, currentLocale } = useI18n()

    // Currency symbol derived from the i18n locale setting
    const currencySymbol = computed(() => {
      return currentCurrency.value === 'JPY' ? '¥' : '$'
    })

    // --- State ---
    const budget = ref(250000)
    const recommendations = ref([])   // raw list from API, sorted by forecasted_demand desc
    const loading = ref(true)
    const error = ref(null)
    const submitting = ref(false)
    const submitted = ref(false)
    const submittedOrder = ref(null)  // full order object returned by POST endpoint

    // --- Computed ---

    // Greedy accumulation: walk the recommendations list in order (already
    // sorted by forecasted_demand desc by the backend) and include each item
    // as long as the running total stays within budget.  Reacts automatically
    // whenever budget or recommendations change — no extra re-fetch needed.
    const includedItems = computed(() => {
      let runningTotal = 0
      const included = []
      for (const item of recommendations.value) {
        if (runningTotal + item.estimated_cost <= budget.value) {
          runningTotal += item.estimated_cost
          included.push(item)
        }
      }
      return included
    })

    // Items that did not fit within the budget
    const excludedItems = computed(() => {
      const includedSkus = new Set(includedItems.value.map(i => i.item_sku))
      return recommendations.value.filter(i => !includedSkus.has(i.item_sku))
    })

    // Sum of estimated costs for included items
    const totalCost = computed(() => {
      return includedItems.value.reduce((sum, item) => sum + item.estimated_cost, 0)
    })

    // --- Data loading ---
    onMounted(async () => {
      try {
        loading.value = true
        recommendations.value = await api.getRestockingRecommendations()
      } catch (e) {
        error.value = 'Failed to load recommendations'
      } finally {
        loading.value = false
      }
    })

    // --- Handlers ---

    async function placeOrder() {
      submitting.value = true
      error.value = null
      try {
        // Map internal recommendation shape to the order item payload shape
        const items = includedItems.value.map(r => ({
          sku: r.item_sku,
          name: r.item_name,
          quantity: r.recommended_quantity,
          unit_cost: r.unit_cost,
          total_cost: r.estimated_cost
        }))
        submittedOrder.value = await api.submitRestockingOrder(budget.value, items)
        submitted.value = true
      } catch (e) {
        error.value = 'Failed to submit order'
      } finally {
        submitting.value = false
      }
    }

    function resetForm() {
      submitted.value = false
      submittedOrder.value = null
      budget.value = 250000
      error.value = null
    }

    // Format a date string for display using the active locale
    function formatDate(dateString) {
      const locale = currentLocale.value === 'ja' ? 'ja-JP' : 'en-US'
      return new Date(dateString).toLocaleDateString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }

    return {
      t,
      currencySymbol,
      budget,
      recommendations,
      loading,
      error,
      submitting,
      submitted,
      submittedOrder,
      includedItems,
      excludedItems,
      totalCost,
      placeOrder,
      resetForm,
      formatDate
    }
  }
}
</script>

<style scoped>
.restocking {
  padding: 0;
}

/* ── Budget card ─────────────────────────────────────────── */

.budget-amount {
  font-size: 2.5rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.03em;
  margin-bottom: 1.25rem;
}

.slider-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.slider-ticks {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: #64748b;
  font-weight: 500;
  padding: 0 2px;
}

/* Range slider — dark-theme-friendly webkit overrides */
.budget-slider {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: #e2e8f0;
  outline: none;
  cursor: pointer;
}

.budget-slider::-webkit-slider-runnable-track {
  height: 6px;
  border-radius: 3px;
  background: #e2e8f0;
}

.budget-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #3b82f6;
  border: 2px solid #ffffff;
  box-shadow: 0 1px 4px rgba(59, 130, 246, 0.4);
  cursor: pointer;
  margin-top: -7px;
  transition: background 0.15s ease, box-shadow 0.15s ease;
}

.budget-slider::-webkit-slider-thumb:hover {
  background: #2563eb;
  box-shadow: 0 1px 8px rgba(59, 130, 246, 0.6);
}

.budget-slider::-moz-range-track {
  height: 6px;
  border-radius: 3px;
  background: #e2e8f0;
  border: none;
}

.budget-slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #3b82f6;
  border: 2px solid #ffffff;
  box-shadow: 0 1px 4px rgba(59, 130, 246, 0.4);
  cursor: pointer;
}

/* ── Recommendations card ────────────────────────────────── */

.budget-badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  background: #dbeafe;
  color: #1e40af;
  letter-spacing: 0.01em;
}

.no-data {
  text-align: center;
  padding: 2rem;
  color: #64748b;
  font-size: 0.938rem;
}

.reco-table {
  width: 100%;
  border-collapse: collapse;
}

/* Included rows get standard td styles from global App.vue */
.row-included td {
  padding: 0.5rem 0.75rem;
  border-top: 1px solid #f1f5f9;
  color: #334155;
  font-size: 0.875rem;
}

/* Excluded rows are dimmed */
.row-excluded td {
  padding: 0.5rem 0.75rem;
  border-top: 1px solid #f1f5f9;
  color: #334155;
  font-size: 0.875rem;
  opacity: 0.45;
}

/* Keep the "Out of budget" badge readable even inside a dimmed row */
.excluded-cost-cell {
  text-align: right;
  opacity: 1 !important;
}

.row-excluded .excluded-cost-cell {
  opacity: 1;
}

.out-of-budget {
  background: #f1f5f9;
  color: #64748b;
  font-size: 0.7rem;
  letter-spacing: 0.02em;
  opacity: 1 !important;
}

/* Trend badges — colours match global badge classes in App.vue */
.badge.increasing {
  background: #d1fae5;
  color: #065f46;
}

.badge.stable {
  background: #dbeafe;
  color: #1e40af;
}

.badge.decreasing {
  background: #fef9c3;
  color: #854d0e;
}

.mono {
  font-family: 'SFMono-Regular', 'Consolas', 'Liberation Mono', monospace;
  font-size: 0.813rem;
}

/* ── Footer bar ─────────────────────────────────────────── */

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 0.75rem 0;
  margin-top: 0.75rem;
  border-top: 1px solid #e2e8f0;
}

.total-label {
  font-size: 1rem;
  color: #475569;
}

.total-label strong {
  color: #0f172a;
  font-size: 1.125rem;
}

/* ── Primary button ─────────────────────────────────────── */

.btn-primary {
  padding: 0.625rem 1.5rem;
  background: #3b82f6;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 0.938rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, opacity 0.15s ease;
}

.btn-primary:hover:not(:disabled) {
  background: #2563eb;
}

.btn-primary:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* ── Success card ───────────────────────────────────────── */

.success-card {
  border-color: #bbf7d0;
  background: #f0fdf4;
}

.success-header {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.success-icon-wrap {
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #4ade80;
  color: #14532d;
  display: flex;
  align-items: center;
  justify-content: center;
}

.success-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #14532d;
  margin-bottom: 0.25rem;
}

.success-subtitle {
  font-size: 0.875rem;
  color: #166534;
}

.success-details {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: #dcfce7;
  border-radius: 8px;
}

.success-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.success-label {
  font-size: 0.875rem;
  color: #166534;
}

.success-value {
  font-size: 0.938rem;
  font-weight: 600;
  color: #14532d;
}

.success-value.mono {
  font-family: 'SFMono-Regular', 'Consolas', 'Liberation Mono', monospace;
  font-size: 0.813rem;
}
</style>
