import {Component, h, Host, Listen, State} from '@stencil/core';

@Component({
  tag: "honey-news-header",
  styleUrl: "honey-news-header.css",
  shadow: true
})
export class HoneyNewsHeader {

  @State() showBackToTop = false;

  connectedCallback() {
    this.updateBackToTop();
  }

  @Listen("scroll", {target: "window", passive: true})
  @Listen("resize", {target: "window"})
  updateBackToTop() {
    this.showBackToTop = window.scrollY > window.innerHeight;
  }

  render() {
    return (
      <Host>
        <honey-navbar/>

        <honey-disclaimer>
          <p slot="title">!!! Das ist eine Demo Seite welche alle Feature der App zeigen soll - aus
            diesem Grund ist auch die Statistik eingeschaltet !!!</p>
          <div slot="body">
            <p>
              Es werden nur Daten zu den abgerufenen Feeds gespeichert (in memory) wie: URL, Anzahl der
              Abfragen und Anzahl valider Anworten.</p><p>
            Sollten Sie die Speicherung nicht wünschen - dann geben Sie bitte keinen neuen Feed ein.
          </p>

            <p>
              Vielen Dank für Ihr Verständnis.</p>
          </div>
        </honey-disclaimer>

        {this.showBackToTop && (
          <button class="back-to-top" type="button" onClick={() => window.scrollTo({top: 0})}>
            Nach oben
          </button>
        )}
      </Host>
    );
  }
}
