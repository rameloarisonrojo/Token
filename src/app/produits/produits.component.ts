import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-produits',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produits.component.html',
  styleUrl: './produits.component.css'
})
export class ProduitsComponent implements OnInit {
  produits: any[] = [];
  constructor(private http: HttpClient) {}

  ngOnInit(): void {
      const token = localStorage.getItem('auth-token');
      if(!token) {
        alert('Pas de token, la requête partira sans autorisation !');
      }
      this.http.get<any[]>('https://jsonplaceholder.typicode.com/posts')
      .subscribe({
        next: data => {
          this.produits = data.slice(0, 5);
        },
        error: err => {
          console.error('Erreur lors de chargement des produits : ', err);
        }
      });
  }
}
