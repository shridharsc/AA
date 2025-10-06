import { Injectable } from '@angular/core';
import posthog from 'posthog-js'
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class PosthogService {
 posthog;

constructor () {

this.posthog = posthog.init (environment.POSTHOG_KEY, {

api_host: environment.POSTHOG_HOST

});
}

trackSignupEvent(userId: string){

  this.posthog.identify(userId); // Identify the user this.
  const isInternalUser = userId.endsWith('@cateina.com');
  posthog.people.set({
    email: userId, // Replace with actual user email
    user_type: isInternalUser ? 'internal' : 'external',
  });
  posthog.capture('user_signed_up'); // Track the event
  
}
}