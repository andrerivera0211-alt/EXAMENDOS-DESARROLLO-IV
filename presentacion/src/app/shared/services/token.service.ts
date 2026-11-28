import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { IToken, ITokenPayload } from '../models/interfaces';

@Injectable({
  providedIn: 'root',
})
export class TokenService {
  private readonly JWT_TOKEN = 'JWT_TOKEN';
  private readonly REFRESH_TOKEN = 'REFRESH_TOKEN';
  private readonly helper = new JwtHelperService();

  setTokens(tokens: IToken): void {
    localStorage.setItem(this.JWT_TOKEN, tokens.token);
    localStorage.setItem(this.REFRESH_TOKEN, tokens.tkRef);
  }

  get token(): string | null {
    return localStorage.getItem(this.JWT_TOKEN);
  }

  get refreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN);
  }

  removeTokens(): void {
    localStorage.removeItem(this.JWT_TOKEN);
    localStorage.removeItem(this.REFRESH_TOKEN);
  }

  decodeToken(): ITokenPayload | null {
    const token = this.token;
    if (!token) {
      return null;
    }
    try {
      return this.helper.decodeToken<ITokenPayload>(token);
    } catch {
      return null;
    }
  }
}
