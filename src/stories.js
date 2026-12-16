import { rooms } from "./breakfast.mjs";
const home = {
  label: "History of Our Home",
  url: "https://bissinghouse.com/the-bissing-house",
};
const register = {
  label: "National Register · Justus Bissing, Jr. Historic District",
  url: "https://npgallery.nps.gov/NRHP/GetAsset/NRHP/03001495_text#page=10",
};
const bissing = {
  label: "A Standard History of Kansas and Kansans, 1919",
  url: "https://usgenwebsites.org/KSGenWeb/archives/1919ks/b/bissinae.html",
};
const basgall = {
  label: "Joseph B. Basgall · Kansas and Kansans, 1919",
  url: "https://usgenwebsites.org/KSGenWeb/archives/1919ks/b/basgaljb.html",
};
const marian = {
  label: "The Marian · October 1949",
  url: "https://core-docs.s3.amazonaws.com/documents/asset/uploaded_file/1767918/The_Marian_-_October_1949.pdf#page=3",
};
const journal = {
  label: "The H.C.C. Journal · September 1926",
  url: "https://core-docs.s3.amazonaws.com/documents/asset/uploaded_file/1767664/The_H.C.C._Journal_-_September_20__1926.pdf#page=4",
};
const edition = [
  {
    chapter: "You ring, we bring",
    source: marian,
    story:
      "Long before you could order breakfast by phone with a tap, Hays had grocery delivery by phone. In 1949, Basgall’s Grocery offered four words of instruction in the school paper. “You ring — we bring.”",
  },
  {
    chapter: "Two Josephs",
    story:
      "The Basgall story in Hays has two Josephs. The elder farmed near Saratov in Russia. His little boy, Joseph B., was four when the family came to America in August 1876.",
  },
  {
    chapter: "Eighty acres in Ellis County",
    story:
      "The Basgalls’ first Kansas farm was near Topeka. Five years later, in 1881, the elder Joseph headed west to Hays and took up an eighty-acre homestead.",
  },
  {
    chapter: "A clerk buys the store",
    story:
      "Joseph B. Basgall went to work at fifteen. His first job was in a store, and he kept putting money aside. In 1899 he had enough to buy out his boss, A. A. Hoover.",
  },
  {
    chapter: "Meet me at Main and Chestnut",
    story:
      "Looking for groceries in Hays a century ago? A 1919 history would have sent you to the corner of Main and Chestnut. By then Joseph Basgall had owned his grocery for twenty years.",
  },
  {
    chapter: "Clara behind the counter",
    story:
      "After finishing school, Clara Basgall went to work alongside her father Joseph in the grocery. There was another Clara in the family, too. Joseph’s sister Clara married a Hays builder named Anton Jacobs.",
  },
  {
    chapter: "Room for eleven",
    story:
      "Try setting a breakfast table for Joseph and Anna Basgall and all their children. You’d need eleven places. The couple married in Hays in 1895 and raised nine children, from Albert to little Anna.",
  },
  {
    chapter: "Two brothers in uniform",
    story:
      "Albert and Joseph Basgall both went to college in Hays. When a Kansas historian caught up with the grocer’s family for a book published in 1919, both sons were serving in the U.S. Army.",
  },
  {
    chapter: "What’s a drayman?",
    story:
      "The 1919 family sketch lists George Basgall as a drayman, someone who hauled goods by wagon. His brother John handled a different sort of cargo as cashier at the Citizens State Bank of Hays.",
  },
  {
    chapter: "Both sides of the school desk",
    story:
      "Young Joseph B. Basgall attended both public and parochial schools in Hays. Years later, after a stretch on the city council, the grocer had a seat on the Hays school board.",
  },
  {
    chapter: "A three-line shopping list",
    source: journal,
    story:
      "In September 1926, J. B. Basgall took out an ad in The H.C.C. Journal. The whole pitch fit into three lines beneath his name. Groceries, meats and fruit. What would you have picked up for breakfast?",
  },
  {
    chapter: "Just two digits",
    source: marian,
    story:
      "Here’s a number you could remember all the way home from school. In October 1949, readers of The Marian could reach Basgall’s Grocery in Hays by asking for 25.",
  },
].map((item) => ({ source: basgall, ...item, edition: "Basgall edition" }));
export const stories = [
  ...rooms.map((room) => ({ ...room, source: home })),
  {
    source: register,
    chapter: "Keeping time in Hays",
    story:
      "Hays lore tells of an “Apostle” clock carved and inlaid by Justus Bissing Jr. He had a hand in the town’s first electric light plant, too.",
  },
  {
    source: register,
    chapter: "Music in the workshop",
    story:
      "For a time, the carpenter who built this house made a musical instrument called the dulcette. The inventor was his younger brother, Petrovitch.",
  },
  {
    source: bissing,
    chapter: "From Catherine to Catherine",
    story:
      "The Bissings came to Ellis County from Catherine, Russia. Settlers from that region carried the name to Catherine, Kansas, just outside Hays.",
  },
  {
    source: bissing,
    chapter: "A shop on Main Street",
    story:
      "Justus’s brother Alex worked in a store from the age of fourteen. In 1900 he bought a small stock of goods and went on to run a store on North Main Street and serve as mayor of Hays.",
  },
  ...edition,
];
