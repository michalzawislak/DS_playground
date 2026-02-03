import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';

interface NavItem {
  label: string;
  path: string;
  icon: string;
}

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="layout">
      <aside class="sidebar">
        <div class="sidebar-header">
          <div class="logo">
            <div class="logo-icon">DS</div>
            <div class="logo-text">
              <h1>Design System</h1>
              <span>Playground v1.0</span>
            </div>
          </div>
        </div>

        <nav class="sidebar-nav">
          <h2>Komponenty</h2>
          <ul>
            @for (item of navItems(); track item.path) {
              <li>
                <a [routerLink]="item.path" routerLinkActive="active">
                  <span class="nav-icon">{{ item.icon }}</span>
                  <span>{{ item.label }}</span>
                </a>
              </li>
            }
          </ul>
        </nav>

        <div class="sidebar-footer">
          <div class="footer-info">
            <span class="label">Zbudowane z</span>
            <span class="value">Angular + CSS</span>
          </div>
        </div>
      </aside>

      <main class="main">
        <div class="content">
          <router-outlet />
        </div>
      </main>
    </div>
  `,
  styles: `
    .layout {
      display: flex;
      height: 100vh;
      overflow: hidden;
    }

    .sidebar {
      width: 280px;
      background: var(--ds-surface);
      border-right: 1px solid var(--ds-border);
      display: flex;
      flex-direction: column;
    }

    .sidebar-header {
      padding: var(--ds-space-lg);
      border-bottom: 1px solid var(--ds-border);
    }

    .logo {
      display: flex;
      align-items: center;
      gap: var(--ds-space-md);
    }

    .logo-icon {
      width: 40px;
      height: 40px;
      border-radius: var(--ds-radius-lg);
      background: linear-gradient(135deg, var(--ds-primary), #a855f7);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: 700;
      font-size: 16px;
    }

    .logo-text h1 {
      font-family: var(--ds-font-display);
      font-size: 18px;
      font-weight: 700;
      color: var(--ds-text);
    }

    .logo-text span {
      font-size: 12px;
      color: var(--ds-text-muted);
    }

    .sidebar-nav {
      flex: 1;
      padding: var(--ds-space-md);
      overflow-y: auto;
    }

    .sidebar-nav h2 {
      padding: 0 var(--ds-space-md);
      margin-bottom: var(--ds-space-sm);
      font-size: 11px;
      font-weight: 600;
      color: var(--ds-text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .sidebar-nav ul {
      list-style: none;
    }

    .sidebar-nav li a {
      display: flex;
      align-items: center;
      gap: var(--ds-space-md);
      padding: 10px var(--ds-space-md);
      border-radius: var(--ds-radius-md);
      color: var(--ds-text);
      text-decoration: none;
      font-weight: 500;
      transition: all 0.2s;
      border: 1px solid transparent;
    }

    .sidebar-nav li a:hover {
      background: var(--ds-surface-elevated);
    }

    .sidebar-nav li a.active {
      background: rgba(99, 102, 241, 0.1);
      color: var(--ds-primary);
      border-color: var(--ds-primary);
    }

    .nav-icon {
      font-size: 18px;
    }

    .sidebar-footer {
      padding: var(--ds-space-md);
      border-top: 1px solid var(--ds-border);
    }

    .footer-info {
      padding: var(--ds-space-sm) var(--ds-space-md);
      background: var(--ds-surface-elevated);
      border-radius: var(--ds-radius-md);
    }

    .footer-info .label {
      display: block;
      font-size: 12px;
      color: var(--ds-text-muted);
    }

    .footer-info .value {
      font-size: 14px;
      font-weight: 500;
      color: var(--ds-text);
    }

    .main {
      flex: 1;
      overflow-y: auto;
    }

    .content {
      padding: var(--ds-space-xl);
    }
  `
})
export class LayoutComponent {
  navItems = signal<NavItem[]>([
    { label: 'Button', path: '/components/button', icon: '🔘' },
    { label: 'Field', path: '/components/field', icon: '📝' },
    { label: 'Table', path: '/components/table', icon: '📊' }
  ]);
}
