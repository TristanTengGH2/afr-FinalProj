/* Content for the site. src: keys into SOURCES */

const SOURCES = {
  douglass: "Douglass, Narrative (1845), ch. 2",
  higginson: "Higginson, Army Life in a Black Regiment (1870)",
  nps_sing: "National Park Service, “The Superpower of Singing”",
  nps_monroe: "National Park Service, “Fort Monroe and the Contrabands of War”",
  archives: "National Archives, “The Fight for Equal Rights”",
  nehs: "New England Historical Society, “54th Massachusetts Waits 18 Months”",
  filson: "Filson Historical Society, 1861 sheet music"
};


const TIMELINE = [
  ["1845", "Frederick Douglass writes that the songs of enslaved people are like “tears of an aching heart,” not signs of happiness.", "gold"],
  ["May 1861", "Three men escape to Fort Monroe, Virginia, and are not sent back. They are called “contraband of war.” Hundreds more follow.", "teal"],
  ["Late 1861", "A chaplain writes down “Go Down Moses.” It is printed as sheet music under the title “O! Let My People Go.”", "gold"],
  ["Nov 1862", "Thomas Wentworth Higginson takes command of a regiment of Black soldiers and begins writing down their songs.", "teal"],
  ["Jan 1, 1863", "At Camp Saxton, South Carolina, as the Emancipation Proclamation is read, formerly enslaved people start singing “My Country, ’Tis of Thee.” Higginson calls it “the choked voice of a race at last unloosed.”", "gold"],
  ["1863–64", "Black soldiers are paid $7 a month after deductions. White soldiers are paid $13. The 54th Massachusetts refuses the lower pay.", "ember"],
  ["Jun 1864", "Congress grants equal pay to Black soldiers and makes the change retroactive (it reaches back to cover earlier service).", "teal"],
  ["1870", "Higginson publishes Army Life in a Black Regiment, which saves the words of the spirituals used on this site.", "gold"]
];

const CLAIMS = [
  ["These songs aren’t entertainment.", "Douglass says people in the North got it wrong when they thought slave singing meant contentment: “Slaves sing most when they are most unhappy.” So when I read a lyric, I try to hear grief and protest at the same time."],
  ["Freedom starts small.", "None of these lyrics mention a law or a president. “No more peck o’ corn” is about food, safety, and having your own time."],
  ["The promise wasn’t kept.", "Men who sang “we’ll fight for liberty” got $7 a month. White soldiers got $13. The 54th Massachusetts protested by turning down all pay for eighteen months."]
];

const SOURCE_LIST = [
  { full: "Douglass, Frederick. <em>Narrative of the Life of Frederick Douglass, an American Slave</em>, Chapter II. 1845. TeachingAmericanHistory.org.", url: "https://teachingamericanhistory.org/document/narrative-of-the-life-of-frederick-douglass-an-american-slave-chapter-ii/" },
  { full: "Higginson, Thomas Wentworth. <em>Army Life in a Black Regiment</em>. Boston: Fields, Osgood, 1870. Project Gutenberg #6764.", url: "https://www.gutenberg.org/ebooks/6764" },
  { full: "Cox, Donna. “The Superpower of Singing: Music and the Struggle Against Slavery.” National Park Service.", url: "https://www.nps.gov/articles/000/the-superpower-of-singing-music-and-the-struggle-against-slavery.htm" },
  { full: "“Fort Monroe and the Contrabands of War.” National Park Service.", url: "https://www.nps.gov/articles/fort-monroe-and-the-contrabands-of-war.htm" },
  { full: "Freeman, Elsie, Wynell Burroughs Schamel, and Jean West. “The Fight for Equal Rights: A Recruiting Poster for Black Soldiers in the Civil War.” <em>Social Education</em> 56, no. 2 (1992). National Archives.", url: "https://www.archives.gov/education/lessons/blacks-civil-war" },
  { full: "Landrigan, Leslie. “The 54th Massachusetts Regiment Waits 18 Months To Get Paid.” New England Historical Society.", url: "https://newenglandhistoricalsociety.com/54th-massachusetts-regiment-waits-18-months-get-paid/" },
  { full: "“The song of the ‘contrabands;’ ‘O let my people go,’ 1861.” Filson Historical Society.", url: "https://filsonhistorical.omeka.net/items/show/6797" },
  { full: "Library of Congress. “Spirituals.” <em>Songs of America</em>.", url: "https://www.loc.gov/collections/songs-of-america/articles-and-essays/musical-styles/ritual-and-worship/spirituals/" },
  { full: "“Collection of African American Oral Histories Brings to Life an Important Chapter in American History.” <em>Weekend Chicago Defender</em>, Oct. 18, 2003. (Background only.)", url: "https://www.proquest.com/newspapers/collection-african-american-oral-histories-brings/docview/2572609390/se-2" }
];

const IMAGES = {
  moses: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Contraband%2C_Fortress_Monroe_LCCN2010652111.jpg/1280px-Contraband%2C_Fortress_Monroe_LCCN2010652111.jpg",
    alt: "Wood engraving from 1861 titled Contraband, Fortress Monroe.",
    caption: "“Contraband, Fortress Monroe,” wood engraving on an 1861 envelope, from the Library of Congress.",
    credit: "Library of Congress via Wikimedia Commons (public domain)",
    link: "https://commons.wikimedia.org/wiki/File:Contraband,_Fortress_Monroe_LCCN2010652111.jpg",
    ratio: "16/10", pos: "center"
  },
  thousand: {
    src: "https://upload.wikimedia.org/wikipedia/commons/7/78/Thomas_Wentworth_Higginson_1862.jpg",
    alt: "Photograph of Thomas Wentworth Higginson in 1862 as colonel of the First South Carolina Volunteers.",
    caption: "Thomas Wentworth Higginson as colonel of the 1st South Carolina Volunteers, 1862. He wrote down this song.",
    credit: "From his wife’s 1914 biography, via Wikimedia Commons (public domain)",
    link: "https://commons.wikimedia.org/wiki/File:Thomas_Wentworth_Higginson_1862.jpg",
    ratio: "4/5", pos: "top"
  },
  free: {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/The_Storming_of_Ft_Wagner-lithograph_by_Kurz_and_Allison_1890_%28cropped%29.jpg/1280px-The_Storming_of_Ft_Wagner-lithograph_by_Kurz_and_Allison_1890_%28cropped%29.jpg",
    alt: "Color lithograph of the 54th Massachusetts storming Fort Wagner in 1863.",
    caption: "“The Storming of Fort Wagner,” lithograph by Kurz & Allison, 1890. It shows the 54th Massachusetts in 1863. It is an artist’s picture made decades later, not an eyewitness image.",
    credit: "Kurz & Allison via Wikimedia Commons (public domain)",
    link: "https://commons.wikimedia.org/wiki/File:The_Storming_of_Ft_Wagner-lithograph_by_Kurz_and_Allison_1890_(cropped).jpg",
    ratio: "3/2", pos: "center"
  }
};

const FALLBACK_AUDIO = {
  src: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Swing_Low%2C_Sweet_Chariot_-_Fisk_Jubilee_Singers_%281909%29.mp3",
  label: "Fisk Jubilee Singers, “Swing Low, Sweet Chariot” (1909)",
  page: "https://commons.wikimedia.org/wiki/File:Swing_Low,_Sweet_Chariot_-_Fisk_Jubilee_Singers_(1909).mp3"
};

const SONGS = [
  /* ======================= SONG 1 ======================= */
  {
    id: "moses",
    number: 1,
    title: "Go Down, Moses",
    alt: "Also called “O! Let My People Go” and “The Contraband’s Freedom Hymn”",
    era: "Slavery and the first escapes to Union lines, 1861",
    blurb: "The story of Exodus told enslaved people that God sides with the enslaved against the people in power. In 1861, when people began escaping to a Union fort, this song went from the plantation into the newspapers.",
    context: [
      ["What was happening", "In May 1861 three men, Frank Baker, Shepard Mallory and James Townsend, escaped to Fort Monroe in Virginia. The Army did not send them back. It called them “contraband of war,” and hundreds more arrived within weeks. (National Park Service, Fort Monroe)"],
      ["How the song got written down", "A chaplain at the fort, Rev. L. C. Lockwood, wrote down the words and music. In 1861 the song was published as sheet music. A note on the music says the people escaping slavery were singing it as they came to the fort. (National Park Service; Filson Historical Society)"],
      ["What to be careful about", "Many “contraband songs” were actually written by Northern white people for political reasons. “Go Down Moses” has roots among enslaved people, but the versions we can read were shaped by those who printed them. (National Park Service)"]
    ],
    versionNote: "These lyrics are the widely sung public-domain version. Versions vary from singer to singer, and that variety is part of the story.",
    audio: {
      src: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Go_down_Moses-Victor_19370-Marian_Anderson.mp3",
      label: "Marian Anderson, “Go Down, Moses” (1924)",
      page: "https://commons.wikimedia.org/wiki/File:Go_down_Moses-Victor_19370-Marian_Anderson.mp3",
      caveat: "This was recorded in 1924, nearly sixty years after emancipation, as a concert arrangement by H. T. Burleigh. It shows how the song lived on, not how it sounded at Fort Monroe in 1861."
    },
    stanzas: [
      [
        { t: "When Israel was in Egypt’s land", src: ["higginson"],
          n: "Higginson wrote that the soldiers in his regiment “based their whole walk and conversation strictly on the ancient Israelites.” This shows that they saw their own lives in the story, with Egypt standing in for the South." },
        { t: "Let my people go", src: ["nps_sing", "filson"],
          n: "This is written as a demand. When they wrote “my people” it shows a community where the law didn’t view them as people. The National Park Service described that it was used as a slogan at some emancipation rallies." },
        { t: "Oppressed so hard they could not stand", src: ["douglass"],
          n: "This line talks about slavery directly. Douglass wrote that the songs show “the sorrows of his heart,” and that he was relieved by them “only as an aching heart is relieved by its tears.” The sadness and the protest are happening together." },
        { t: "Let my people go", src: ["nps_sing"],
          n: "The refrain repeats after every line. In many spirituals one person leads and the group answers, so the demand is coming from a whole community instead of one person." }
      ],
      [
        { t: "Go down, Moses", src: ["nps_sing"],
          n: "“Go down” can be interpreted as going down South, into slavery, since that is where Moses has to go to free people. Harriet Tubman was called “the Moses of her people,” so listeners may have made that connection. There is no proof that any singer meant her." },
        { t: "Way down in Egypt’s land", src: ["nps_sing"],
          n: "To an overseer this could sound like a normal hymn. The National Park Service says coded language in songs came from West African traditions and let people talk about justice and their feelings in ways enslavers would not allow." },
        { t: "Tell old Pharaoh", src: ["higginson"],
          n: "The enslaver is compared to Pharaoh, and the enslaved are the ones giving the order. Higginson’s soldiers also sang “My Army Cross Over,” which has the line “Pharaoh’s army drownded!”" },
        { t: "Let my people go", src: ["nps_sing"],
          n: "By 1861 this line could be read more simply. When people escaping slavery sang it near a Union fort, it was kind of a request to not be sent back." }
      ],
      [
        { t: "Thus saith the Lord, bold Moses said", src: ["douglass"],
          n: "The authority here moves from the courts, which had no place for the enslaved, to God. Douglass said every tone of these songs was “a testimony against slavery, and a prayer to God for deliverance from chains.”" },
        { t: "If not I’ll smite your first-born dead", src: ["nps_sing"],
          n: "This is the harshest line in the song, but it is God speaking and not the singers. The Bible gave them a way to talk about judgment without making a threat themselves." },
        { t: "Let my people go", src: ["nps_sing"],
          n: "This is the third time the refrain is sung. The same words can mean different things depending on who is singing: enslaved people in the quarters, people arriving at Fort Monroe, or Northern readers looking at sheet music in December 1861." }
      ],
      [
        { t: "No more shall they in bondage toil", src: ["higginson"],
          n: "“No more” is how these songs describe freedom, and Song 2 is built almost entirely on it. Freedom is described first as the end of what was done to them." },
        { t: "Let them come out with Egypt’s spoil", src: ["archives", "higginson"],
          n: "In Exodus, the Israelites leaving Egypt brought gold and silver along with them. This can be interpreted as payment for work they never received payment for. This is likened to the Union Army, in which those who sang this song also wouldn’t have been paid." }
      ]
    ]
  },

  /* ======================= SONG 2 ======================= */
  {
    id: "thousand",
    number: 2,
    title: "Many Thousand Go",
    alt: "Related versions are called “No More Auction Block for Me”",
    era: "Emancipation at Port Royal, South Carolina, 1861–63",
    blurb: "There’s no Bible story here. The song is just a list of things that are over. Higginson said it was the newest spiritual he collected, made up during the war itself.",
    context: [
      ["What was happening", "In November 1861 Union forces took the Sea Islands near Port Royal, South Carolina. Many slaveholders fled, and thousands of enslaved people stayed behind. Thomas Wentworth Higginson, a white abolitionist, later led a regiment of Black soldiers here, many of them formerly enslaved."],
      ["What Higginson said about it", "He wrote that the song was “composed by nobody knew whom” and “had been sung in secret to avoid detection.” Even a list of rations was risky to sing aloud."],
      ["What to be careful about", "Higginson wrote the words in dialect spelling, like “tousand” for “thousand.” That spelling shows how a white listener heard the words. We lose the tune, the rhythm, and how it was really sung."]
    ],
    versionNote: "These are the words Higginson wrote down in 1870. A longer version, “No More Auction Block for Me,” was also widely sung.",
    audio: null,
    stanzas: [
      [
        { t: "No more peck o’ corn for me", src: ["higginson"],
          n: "Higginson explains that “The peck of corn and pint of salt were slavery’s rations.” A peck is about 8 quarts, so they are rallying against the small portion sizes." },
        { t: "No more, no more", src: ["higginson"],
          n: "The repetition makes it sound like someone saying a new sentence out loud to see if it is true." },
        { t: "No more peck o’ corn for me", src: ["higginson"],
          n: "Each verse repeats its first line. In group singing this gives everyone time to join in." },
        { t: "Many tousand go", src: ["nps_sing", "nps_monroe"],
          n: "The song shifts from “me” to “many thousand.” The National Park Service estimates that between 400,000 and 500,000 people fled to Union-held areas during the war, so the song is kind of counting them." }
      ],
      [
        { t: "No more driver’s lash for me", src: ["higginson"],
          n: "A “driver” was an enslaved man forced to supervise other workers on the overseer’s orders, and the lash was his tool. The song names the whip out loud." },
        { t: "No more pint o’ salt for me", src: ["higginson"],
          n: "Salt and corn were the weekly rations. Freedom here is described through daily needs: food, safety, and time." },
        { t: "No more hundred lash for me", src: ["higginson"],
          n: "A hundred lashes was a real punishment. This is the closest the song gets to describing the violence directly." }
      ],
      [
        { t: "No more mistress’ call for me", src: ["higginson"],
          n: "The mistress’s call could summon household workers at any hour. This can be interpreted as losing control of your own time, and it brings women’s work into the song. Higginson doesn’t explain this verse." },
        { t: "No more, no more", src: ["douglass"],
          n: "Douglass warned that singing isn’t proof of happiness: “Slaves sing most when they are most unhappy.” This song sounds joyful, but every “no more” is also a list of what people lived through." },
        { t: "Many tousand go", src: ["nps_sing"],
          n: "The song ends on the crowd, the same place it started. There is no president, no Union, and no destination in it. It is about leaving, and it doesn’t say what freedom will look like once they get there." }
      ]
    ]
  },

  /* ======================= SONG 3 ======================= */
  {
    id: "free",
    number: 3,
    title: "We’ll Soon Be Free",
    alt: "A spiritual recorded among the 1st South Carolina Volunteers",
    era: "Black soldiers in the Union Army, 1862–64",
    blurb: "This is the song my whole project turns on. It promises freedom and the chance to fight for it, and it was sung by men the government paid less than white soldiers for the same work.",
    context: [
      ["Why it was dangerous", "Higginson reports that people were put in jail in Georgetown, South Carolina, at the start of the war for singing this song. “We’ll soon be free” was “too dangerous an assertion.”"],
      ["The pay gap", "Black soldiers were first paid $10 a month, minus $3 for clothing: a net $7. White soldiers got $13 and no clothing deduction. (National Archives) Higginson’s regiment had a direct promise from the War Department of equal pay. It was broken."],
      ["The protest", "Sergeant William Walker of the 3rd South Carolina was shot by order of a court-martial for leading his company to put down their weapons over the pay issue (Higginson). The 54th Massachusetts refused any pay at the lower rate and went about eighteen months without. At the 1864 Battle of Olustee they shouted “Massachusetts and seven dollars a month!” (New England Historical Society). Congress finally granted equal pay in June 1864."]
    ],
    versionNote: "This is Higginson’s 1870 version of a song sung around the regiment’s camps. The “drummer boy” comment below is his report of a talk in his tent.",
    audio: null,
    pay: true,
    stanzas: [
      [
        { t: "We’ll soon be free", src: ["higginson"],
          n: "In Georgetown, South Carolina, the people singing this song were jailed at the start of the war. It is kind of describing the promise made to some of the Black population in the military that fighting would have brought them freedom." },
        { t: "When de Lord will call us home", src: ["higginson"],
          n: "Higginson reports that a drummer boy told him, “Dey tink de Lord mean for say de Yankees.” So “the Lord” could mean the Union Army, and “home” could mean heaven or freedom behind Union lines. It depended on who was listening." },
        { t: "My brudder, how long", src: ["douglass"],
          n: "The question isn’t “if,” it’s “how long.” Douglass described the slave songs as “tones loud, long, and deep.”" },
        { t: "’Fore we done sufferin’ here?", src: ["douglass", "higginson"],
          n: "“Sufferin’ here” could mean slavery, or it could mean army life for men who were still in segregated units, still doing hard labor, and whose families weren’t getting paid." }
      ],
      [
        { t: "It won’t be long", src: ["higginson"],
          n: "This is a promise the singers make to each other. On the march it could also answer how long the war would last." },
        { t: "We’ll walk de miry road", src: ["higginson"],
          n: "A “miry” road is a muddy one where a traveler gets stuck. For soldiers marching through Carolina and Florida this was literally true, so the line works as both a religious image and a description of the day’s walk." },
        { t: "Where pleasure never dies", src: ["higginson"],
          n: "This points to heaven, but a heaven described as pleasure and not just rest. After a life of work with no reward, the promise is joy that doesn’t end." },
        { t: "We’ll walk de golden street", src: ["higginson"],
          n: "The golden street comes from the Book of Revelation. In a country where Black people were legally unable to own property, it is also a promise of wealth." }
      ],
      [
        { t: "We’ll soon be free, when Jesus sets me free", src: ["douglass"],
          n: "The pronoun changes from “we” to “me” in one line, so freedom is shared and personal at the same time. It also shows the belief that no human being had the right to give freedom or take it away." },
        { t: "We’ll fight for liberty", src: ["archives", "higginson"],
          n: "This line is the main idea of my project. About 179,000 Black men served as soldiers, around ten percent of the Union Army, and nearly 40,000 died (National Archives). They were “fighting for liberty” in segregated units for less pay. Their own words can be turned back on the government: people who fight for liberty are owed the same $13 a month." },
        { t: "When de Lord will call us home", src: ["higginson", "archives"],
          n: "After the pay story, “home” sounds different. When the army pulled his regiment back from Florida in April 1863, Higginson wrote that he feared his men saw him as “a sort of reversed Moses, whose Pisgah fronted in the wrong direction.” Pisgah is the mountain where Moses saw the Promised Land." }
      ]
    ]
  }
];
