import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { App, appConfig } from './app/app';

const bootstrap = (context: BootstrapContext) =>
    bootstrapApplication(App, appConfig, context);

export default bootstrap;
