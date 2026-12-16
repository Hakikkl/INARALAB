/* =====================================================================
   CONFIGURATION DU SITE : c'est le seul fichier à modifier pour changer
   le numéro WhatsApp, les coordonnées ou le nom de la boutique.
   ===================================================================== */
window.SITE_CONFIG = {
  storeName: "INARA LAB",

  /* NUMÉRO WHATSAPP : format international, chiffres seulement, sans + ni espaces.
     Exemple Maroc : 212612345678  (212 + numéro sans le 0 initial)            */
  whatsappNumber: "212XXXXXXXXX",

  currency: "DH",

  /* Coordonnées affichées en bas de page. Laissez "" pour masquer une ligne. */
  contact: {
    phone: "+212 720164074",        // ex : "+212 6 12 34 56 78"
    email: "",        // ex : "contact@inaralab.ma"
    address: "",      // ex : "Rue ..., Fès"
    hours: "",        // ex : "Lun-Sam, 10h-19h"
    instagram: "",    // lien complet, ex : "https://instagram.com/inaralab"
    facebook: "",
    tiktok: ""
  },

  /* Panier : permet de regrouper plusieurs produits dans un seul message WhatsApp. */
  enableCart: true,

  /* Nombre de produits affichés à chaque « Afficher plus ». */
  pageSize: 24,

  /* Texte des messages WhatsApp. */
  orderGreeting: "Bonjour INARA LAB,",
  orderClosing: "Merci de me confirmer la disponibilité et les modalités de livraison.",

  /* Libellés de disponibilité. Dans products.json, "stock_status" peut valoir :
     unknown (par défaut), in_stock, low_stock, out_of_stock.                   */
  stockLabels: {
    unknown: "Disponibilité confirmée sur WhatsApp",
    in_stock: "En stock",
    low_stock: "Stock limité",
    out_of_stock: "Rupture de stock"
  }
};
