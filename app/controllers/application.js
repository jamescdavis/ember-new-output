import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';

export default class ApplicationController extends Controller {
  @tracked productId = undefined;
  @tracked config = { modules: [] };

  @action
  randomize() {
    this.productId = Math.random().toString().slice(2);
    const includeVideo = Math.random() < 0.5;
    this.config = {
      modules: includeVideo ? ['text', 'video', 'image'] : ['image', 'text'],
    };
  }

  get modules() {
    return this.config.modules.join(', ');
  }
}
