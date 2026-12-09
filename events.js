// Optredens van JAZDA
// Voeg hier nieuwe optredens toe. De website deelt ze automatisch in bij
// "Komende optredens" of "Afgelopen optredens" op basis van de datum.
//
// Velden:
//   date      (verplicht) "JJJJ-MM-DD"
//   venue     (verplicht) naam van de locatie / het evenement
//   city      (verplicht) plaats
//   time      (optioneel) bijv. "20:30"
//   info      (optioneel) korte extra tekst, bijv. "met support van ..."
//   infoLinks (optioneel) maak woorden in de info klikbaar,
//             bijv. { "Broos": "https://www.instagram.com/broos.deband/" }
//   link      (optioneel) URL naar tickets of evenementpagina
//   linkText  (optioneel) tekst van de knop, standaard "Tickets"
//
// Voorbeeld:
//   {
//       date: "2026-12-14",
//       time: "20:30",
//       venue: "Café De Ruimte",
//       city: "Amsterdam",
//       info: "Releaseshow",
//       link: "https://example.com/tickets",
//       linkText: "Tickets"
//   },

const EVENTS = [
    {
        date: "2026-11-13",
        time: "20:00",
        venue: "Buurthuis Plan C",
        city: "Amsterdam",
        info: "Live muziek met Jazda",
        link: "https://www.plancdiamantbuurt.nl/agenda/live-muziek-met-jazda"
    },
    {
        date: "2027-01-08",
        time: "20:00",
        venue: "Cinetol",
        city: "Amsterdam",
        info: "Samen met de band Broos",
        infoLinks: { "Broos": "https://www.instagram.com/broos.deband/" },
        link: "https://www.cinetol.nl/events/jazda-broos?fbclid=PAdGRleAWGf_ZleHRuA2FlbQIxMQBwZG9mAmZkaWQWUTzS1IvHAO6MNPR_oZvCrCAch4uOj3NydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp4OB4x4w0UFf_Ubb8CyOhL3VWkZE2B-c6JC-2bWgSESl9ZgJgmDt5VlsGOxx_aem__2t21eiwr180ryHgSoZfhQ",
    },
    {
        date : "2025-05-17",
        time : "20:00",
        venue : "Kalemegdan",
        city : "Amsterdam",
        info : "Debuut concert bij de buurt restaurant cafe Kalemegdan"
    },
];
