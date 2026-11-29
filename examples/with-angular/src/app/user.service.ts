import { Injectable, inject } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { type User } from './models'

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly http = inject(HttpClient)

  getUser() {
    return this.http.get<User>('http://localhost/api/user')
  }
}
