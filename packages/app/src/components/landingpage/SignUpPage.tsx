import React from 'react';
import { HtmlPage } from './HtmlPage';

const signUpPageUrl = new URL('./signup.html', import.meta.url).toString();

export default function SignUpPage() {
  return <HtmlPage src={signUpPageUrl} title="Sign Up" />;
}
