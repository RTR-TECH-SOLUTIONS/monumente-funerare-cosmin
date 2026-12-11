# Monumente funerare Cosmin (Curtici) — demo

Demo de prezentare pentru lead-ul WhatsApp +40 761 652 347 (11 dec 2026).
Structura, măsurile și paleta urmează lemeta.ro 1 la 1, la cererea lui Mario; textele, numele și pozele sunt ale clientului
(pagina de Facebook „Monumente funerare Cosmin”, Curtici, jud. Arad).

```
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ static
```

Datele sunt toate în `src/data/site.ts`, stilurile în `src/styles/global.css`.

## Ce e doar de prezentare (TODO(real))
- **Telefon**: butoanele de apel folosesc 0766 712 973 (de pe logo și din pozele lui), WhatsApp-ul folosește 0761 652 347
  (numărul de pe care a scris). De confirmat cu clientul care număr pe ce buton.
- **Modele**: numele modelelor sunt descrise de noi după poze; lipsesc dimensiunile și prețurile. „Vedeți modelul” deschide
  poza mare și un mesaj WhatsApp precompletat cu numele modelului.
- **Adresa atelierului și programul**: lipsesc. Harta din subsol duce doar la Curtici.
- **Pozele**: luate de pe Facebook-ul lui. Pe hero și pe un model am acoperit inscripțiile cu numele defuncților; pozele cu
  nume citibile (copii, persoane în viață) au fost lăsate deoparte.
- **Paleta**: negru cald și bronz auriu din logoul lui, cu alb de marmură; titluri Newsreader, text Figtree. Structura a rămas cea de pe lemeta.ro.

## La proiectul real
- Pagini separate pe categorii (cruci marmură, monumente granit, placări), cu poze și prețuri „de la”.
- Galerie completă de lucrări.
- SEO local: „monumente funerare Curtici / Arad”, LocalBusiness, Google Business Profile.
- Pachetul legal (cookie, termeni, confidențialitate) și creditul „Realizat de MR Websites” în subsol.
- Hartă Google cu adresa exactă (componenta `HartaGoogle.astro` din `templates/prezentare/parchet`).
