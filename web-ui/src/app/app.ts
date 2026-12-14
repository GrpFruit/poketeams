import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface PokemonListItem {
  name: string;
}

interface PokemonList {
  results: PokemonListItem[];
}

interface PokemonDetail {
  name: string;
  sprites: { front_default: string | null };
  types: { type: { name: string } }[];
}

// One page: the first 20 Pokémon from the gateway; click one for its sprite and types.
// Every call goes to /api/ on this same site; nginx forwards it to the gateway.
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly http = inject(HttpClient);

  protected readonly pokemon = signal<PokemonListItem[]>([]);
  protected readonly selected = signal<PokemonDetail | null>(null);
  protected readonly error = signal<string | null>(null);

  constructor() {
    this.http.get<PokemonList>('/api/pokemon?limit=20').subscribe({
      next: (list) => this.pokemon.set(list.results),
      error: () => this.error.set('Could not reach the API gateway.'),
    });
  }

  protected select(name: string): void {
    this.http.get<PokemonDetail>(`/api/pokemon/${encodeURIComponent(name)}`).subscribe({
      next: (detail) => this.selected.set(detail),
      error: () => this.error.set(`Could not load ${name}.`),
    });
  }
}
