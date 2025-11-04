import Component from '@glimmer/component';

export default class extends Component {
  get hasVideo() {
    return this.args.ui.modules.includes('video');
  }
}
