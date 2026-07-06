import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Weather,WeatherService } from '../weather';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather.html',
  styleUrl: './weather.css'
})
export class WeatherComponent implements OnInit {
  private weatherService = inject(WeatherService);
  private cdr = inject(ChangeDetectorRef);
  
  forecasts: Weather[] = [];
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    this.fetchWeather();
  }

  fetchWeather(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.weatherService.getWeather().subscribe({
      next: (data) => {
        this.forecasts = data;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.errorMessage = 'Failed to load weather data. Please try again later.'; 
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }
}