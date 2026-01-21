import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="home">
      <header class="hero">
        <h1>Design System <span>Playground</span></h1>
        <p>
          Witaj w interaktywnym środowisku do eksploracji komponentów design systemu. 
          Przeglądaj, testuj i poznawaj API każdego komponentu.
        </p>
      </header>

      <div class="cards">
        <div class="card">
          <div class="card-icon" style="background: rgba(99, 102, 241, 0.2)">🧩</div>
          <h3>Komponenty</h3>
          <p>Gotowe do użycia komponenty UI z pełną dokumentacją API i przykładami.</p>
        </div>

        <div class="card">
          <div class="card-icon" style="background: rgba(16, 185, 129, 0.2)">⚡</div>
          <h3>Signals</h3>
          <p>Wykorzystuje nowy system reaktywności Angular z sygnałami.</p>
        </div>
      </div>

      <div class="cta">
        <h3>🚀 Szybki start</h3>
        <p>Wybierz komponent z menu po lewej stronie, aby zobaczyć jego warianty i API.</p>
        <a routerLink="/components/button" class="cta-button">Zobacz Button →</a>
      </div>
    </div>
  `,
  styles: `
    .home {
      max-width: 800px;
    }

    .hero {
      margin-bottom: var(--ds-space-2xl);
    }

    .hero h1 {
      font-family: var(--ds-font-display);
      font-size: 48px;
      font-weight: 700;
      color: var(--ds-text);
      margin-bottom: var(--ds-space-md);
    }

    .hero h1 span {
      color: var(--ds-primary);
    }

    .hero p {
      font-size: 20px;
      color: var(--ds-text-muted);
      line-height: 1.6;
    }

    .cards {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: var(--ds-space-lg);
      margin-bottom: var(--ds-space-2xl);
    }

    .card {
      padding: var(--ds-space-lg);
      background: var(--ds-surface);
      border: 1px solid var(--ds-border);
      border-radius: var(--ds-radius-xl);
      transition: border-color 0.2s;
    }

    .card:hover {
      border-color: rgba(99, 102, 241, 0.5);
    }

    .card-icon {
      width: 48px;
      height: 48px;
      border-radius: var(--ds-radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      margin-bottom: var(--ds-space-md);
    }

    .card h3 {
      font-size: 18px;
      font-weight: 600;
      color: var(--ds-text);
      margin-bottom: var(--ds-space-sm);
    }

    .card p {
      font-size: 14px;
      color: var(--ds-text-muted);
    }

    .cta {
      padding: var(--ds-space-lg);
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(168, 85, 247, 0.2));
      border: 1px solid rgba(99, 102, 241, 0.3);
      border-radius: var(--ds-radius-xl);
    }

    .cta h3 {
      font-size: 18px;
      font-weight: 600;
      color: var(--ds-text);
      margin-bottom: var(--ds-space-sm);
    }

    .cta p {
      color: var(--ds-text-muted);
      margin-bottom: var(--ds-space-md);
    }

    .cta-button {
      display: inline-flex;
      align-items: center;
      gap: var(--ds-space-sm);
      padding: 8px 16px;
      background: var(--ds-primary);
      color: white;
      text-decoration: none;
      border-radius: var(--ds-radius-md);
      font-weight: 500;
      transition: background 0.2s;
    }

    .cta-button:hover {
      background: var(--ds-primary-hover);
    }
  `
})
export class HomeComponent {}
