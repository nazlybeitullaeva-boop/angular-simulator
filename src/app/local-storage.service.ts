import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LocalStorageService {
  public set<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  public get<T>(key: string): T | null {
    const savedValue = localStorage.getItem(key);

    if (savedValue === null) {
      return null;
    }

    try {
      return JSON.parse(savedValue) as T;
    } catch {
      return savedValue as T;
    }
  }

  public remove(key: string): void {
    localStorage.removeItem(key);
  }

  public clear(): void {
    localStorage.clear();
  }
}
