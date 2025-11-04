import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { schedule } from '@ember/runloop';

export default class extends Component {
  @tracked hasVideo = false;

  @action
  scheduleCheckVideo() {
    schedule('afterRender', this, function () {
      this.hasVideo = Boolean(document.querySelector('video'));
    });
  }
}
