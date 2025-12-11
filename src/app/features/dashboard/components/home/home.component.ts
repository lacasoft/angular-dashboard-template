import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <div class="page-header">
      <h1 class="page-title">{{ 'DASHBOARD.TITLE' | translate }}</h1>
      <p class="page-subtitle">{{ 'DASHBOARD.WELCOME_MESSAGE' | translate }}</p>
    </div>

    <!-- Stats Cards -->
    <div class="row g-4 mb-4">
      @for (stat of stats; track stat.titleKey) {
        <div class="col-12 col-sm-6 col-xl-3">
          <div class="card stat-card">
            <div class="card-body">
              <div class="d-flex align-items-center gap-3">
                <div class="stat-icon" [style.background-color]="stat.bgColor">
                  <i class="bi {{ stat.icon }}" [style.color]="stat.color"></i>
                </div>
                <div>
                  <p class="stat-label text-muted mb-1">{{ stat.titleKey | translate }}</p>
                  <h4 class="stat-value mb-0">{{ stat.value }}</h4>
                </div>
              </div>
              @if (stat.change) {
                <div class="stat-change mt-3">
                  <span
                    class="badge"
                    [class.bg-label-success]="stat.changeType === 'positive'"
                    [class.bg-label-danger]="stat.changeType === 'negative'"
                  >
                    <i
                      class="bi"
                      [class.bi-arrow-up]="stat.changeType === 'positive'"
                      [class.bi-arrow-down]="stat.changeType === 'negative'"
                    ></i>
                    {{ stat.change }}
                  </span>
                  <span class="text-muted ms-2">{{ 'COMMON.VS_LAST_MONTH' | translate }}</span>
                </div>
              }
            </div>
          </div>
        </div>
      }
    </div>

    <div class="row g-4">
      <!-- Recent Activity -->
      <div class="col-12 col-lg-8">
        <div class="card">
          <div class="card-header">
            <h5 class="card-title">{{ 'DASHBOARD.RECENT_ACTIVITY' | translate }}</h5>
          </div>
          <div class="card-body">
            <div class="activity-list">
              @for (activity of activities; track activity.id) {
                <div class="activity-item">
                  <div class="activity-icon" [style.background-color]="activity.bgColor">
                    <i class="bi {{ activity.icon }}" [style.color]="activity.color"></i>
                  </div>
                  <div class="activity-content">
                    <p class="activity-text mb-1">
                      {{ activity.textKey | translate: activity.textParams }}
                    </p>
                    <span class="activity-time text-muted">{{
                      activity.timeKey | translate: activity.timeParams
                    }}</span>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="col-12 col-lg-4">
        <div class="card">
          <div class="card-header">
            <h5 class="card-title">{{ 'DASHBOARD.QUICK_ACTIONS' | translate }}</h5>
          </div>
          <div class="card-body">
            <div class="d-grid gap-2">
              @for (action of quickActions; track action.labelKey) {
                <button class="btn btn-outline-primary text-start">
                  <i class="bi {{ action.icon }} me-2"></i>
                  {{ action.labelKey | translate }}
                </button>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    .stat-card {
      .stat-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 3rem;
        height: 3rem;
        border-radius: 0.5rem;

        i {
          font-size: 1.5rem;
        }
      }

      .stat-label {
        font-size: 0.875rem;
      }

      .stat-value {
        font-weight: 600;
        color: var(--heading-color, #566a7f);

        [data-theme='dark'] & {
          color: #cac8dc;
        }
      }

      .stat-change {
        font-size: 0.8125rem;
      }
    }

    .activity-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .activity-item {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--border-light, #e9ecef);

      &:last-child {
        padding-bottom: 0;
        border-bottom: none;
      }

      [data-theme='dark'] & {
        border-color: #444564;
      }
    }

    .activity-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      flex-shrink: 0;

      i {
        font-size: 1rem;
      }
    }

    .activity-content {
      flex: 1;
      min-width: 0;
    }

    .activity-text {
      font-size: 0.9375rem;
      color: var(--body-color, #697a8d);

      [data-theme='dark'] & {
        color: #b2afc7;
      }
    }

    .activity-time {
      font-size: 0.75rem;
    }
  `,
})
export class DashboardHomeComponent {
  stats = [
    {
      titleKey: 'DASHBOARD.STATS.TOTAL_USERS',
      value: '1,234',
      icon: 'bi-people',
      color: '#2563eb',
      bgColor: '#dbeafe',
      change: '+12.5%',
      changeType: 'positive' as const,
    },
    {
      titleKey: 'DASHBOARD.STATS.REVENUE',
      value: '$45,678',
      icon: 'bi-currency-dollar',
      color: '#71dd37',
      bgColor: '#e8fadf',
      change: '+8.2%',
      changeType: 'positive' as const,
    },
    {
      titleKey: 'DASHBOARD.STATS.ORDERS',
      value: '567',
      icon: 'bi-cart',
      color: '#03c3ec',
      bgColor: '#d7f5fc',
      change: '-3.1%',
      changeType: 'negative' as const,
    },
    {
      titleKey: 'DASHBOARD.STATS.SESSIONS',
      value: '12,456',
      icon: 'bi-graph-up',
      color: '#ffab00',
      bgColor: '#fff2d6',
      change: '+25.4%',
      changeType: 'positive' as const,
    },
  ];

  activities = [
    {
      id: 1,
      textKey: 'DASHBOARD.ACTIVITIES.NEW_USER',
      textParams: { email: 'john.doe@email.com' },
      timeKey: 'DASHBOARD.TIME.MINUTES_AGO',
      timeParams: { count: 2 },
      icon: 'bi-person-plus',
      color: '#2563eb',
      bgColor: '#dbeafe',
    },
    {
      id: 2,
      textKey: 'DASHBOARD.ACTIVITIES.PAYMENT_RECEIVED',
      textParams: { amount: '$299.00' },
      timeKey: 'DASHBOARD.TIME.MINUTES_AGO',
      timeParams: { count: 15 },
      icon: 'bi-credit-card',
      color: '#71dd37',
      bgColor: '#e8fadf',
    },
    {
      id: 3,
      textKey: 'DASHBOARD.ACTIVITIES.NEW_ORDER',
      textParams: { orderId: '12345' },
      timeKey: 'DASHBOARD.TIME.HOURS_AGO',
      timeParams: { count: 1 },
      icon: 'bi-bag',
      color: '#03c3ec',
      bgColor: '#d7f5fc',
    },
    {
      id: 4,
      textKey: 'DASHBOARD.ACTIVITIES.BACKUP_COMPLETED',
      textParams: {},
      timeKey: 'DASHBOARD.TIME.HOURS_AGO',
      timeParams: { count: 3 },
      icon: 'bi-cloud-check',
      color: '#8592a3',
      bgColor: '#ebeef0',
    },
  ];

  quickActions = [
    { labelKey: 'DASHBOARD.ACTIONS.ADD_USER', icon: 'bi-person-plus' },
    { labelKey: 'DASHBOARD.ACTIONS.CREATE_REPORT', icon: 'bi-file-earmark-text' },
    { labelKey: 'DASHBOARD.ACTIONS.SEND_NOTIFICATION', icon: 'bi-bell' },
    { labelKey: 'DASHBOARD.ACTIONS.VIEW_ANALYTICS', icon: 'bi-bar-chart' },
  ];
}
