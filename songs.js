// Jahr|Interpret|Titel|Merkmale   (d = deutschsprachig, r = Rock/Metal)
// Jahr = erste Veröffentlichung. Neue Songs einfach als Zeile ergänzen, am besten ganz unten.
var SONGS=`1961|Ben E. King|Stand by Me
1961|Elvis Presley|Can't Help Falling in Love
1963|The Beatles|I Want to Hold Your Hand
1963|Johnny Cash|Ring of Fire
1964|The Animals|The House of the Rising Sun|r
1964|Roy Orbison|Oh, Pretty Woman
1965|The Beatles|Yesterday
1965|The Rolling Stones|(I Can't Get No) Satisfaction|r
1965|The Mamas & The Papas|California Dreamin'
1966|The Rolling Stones|Paint It, Black|r
1966|The Monkees|I'm a Believer
1966|The Beach Boys|Good Vibrations
1967|The Doors|Light My Fire|r
1967|Aretha Franklin|Respect
1967|Van Morrison|Brown Eyed Girl
1967|Louis Armstrong|What a Wonderful World
1967|Procol Harum|A Whiter Shade of Pale
1967|Scott McKenzie|San Francisco
1968|The Beatles|Hey Jude
1968|Steppenwolf|Born to Be Wild|r
1968|Otis Redding|(Sittin' On) The Dock of the Bay
1968|Marvin Gaye|I Heard It Through the Grapevine
1969|Creedence Clearwater Revival|Bad Moon Rising|r
1969|Neil Diamond|Sweet Caroline
1969|Led Zeppelin|Whole Lotta Love|r
1969|David Bowie|Space Oddity
1969|The Jackson 5|I Want You Back
1969|Frank Sinatra|My Way
1969|The Beatles|Here Comes the Sun
1970|Simon & Garfunkel|Bridge over Troubled Water
1970|The Beatles|Let It Be
1970|Black Sabbath|Paranoid|r
1971|John Lennon|Imagine
1971|Led Zeppelin|Stairway to Heaven|r
1971|John Denver|Take Me Home, Country Roads
1971|Bill Withers|Ain't No Sunshine
1971|Don McLean|American Pie
1972|Elton John|Rocket Man
1972|Deep Purple|Smoke on the Water|r
1972|Stevie Wonder|Superstition
1973|Bob Dylan|Knockin' on Heaven's Door
1973|Pink Floyd|Money|r
1973|ZZ Top|La Grange|r
1974|ABBA|Waterloo
1974|Lynyrd Skynyrd|Sweet Home Alabama|r
1974|Carl Douglas|Kung Fu Fighting
1975|Queen|Bohemian Rhapsody|r
1975|Aerosmith|Walk This Way|r
1975|ABBA|Mamma Mia
1975|Pink Floyd|Wish You Were Here|r
1975|Bruce Springsteen|Born to Run|r
1976|ABBA|Dancing Queen
1976|Boston|More Than a Feeling|r
1976|Eagles|Hotel California|r
1976|Boney M.|Daddy Cool
1976|Blue Öyster Cult|(Don't Fear) The Reaper|r
1977|Queen|We Are the Champions|r
1977|Queen|We Will Rock You|r
1977|Bee Gees|Stayin' Alive
1977|Fleetwood Mac|Dreams
1977|David Bowie|Heroes
1977|Donna Summer|I Feel Love
1977|Ram Jam|Black Betty|r
1978|Gloria Gaynor|I Will Survive
1978|Village People|Y.M.C.A.
1978|Toto|Hold the Line|r
1978|Dire Straits|Sultans of Swing|r
1978|Boney M.|Rasputin
1978|The Police|Roxanne
1978|Earth, Wind & Fire|September
1979|AC/DC|Highway to Hell|r
1979|Pink Floyd|Another Brick in the Wall|r
1979|The Buggles|Video Killed the Radio Star
1979|ABBA|Gimme! Gimme! Gimme!
1979|Michael Jackson|Don't Stop 'Til You Get Enough
1979|Supertramp|The Logical Song
1979|KISS|I Was Made for Lovin' You|r
1980|AC/DC|Back in Black|r
1980|Blondie|Call Me
1980|Motörhead|Ace of Spades|r
1980|ABBA|The Winner Takes It All
1980|Queen|Another One Bites the Dust
1980|Ozzy Osbourne|Crazy Train|r
1980|Judas Priest|Breaking the Law|r
1980|Dolly Parton|9 to 5
1981|Soft Cell|Tainted Love
1981|Journey|Don't Stop Believin'|r
1981|Queen & David Bowie|Under Pressure
1981|Phil Collins|In the Air Tonight
1981|Kim Wilde|Kids in America
1981|The Human League|Don't You Want Me
1981|Joan Jett & The Blackhearts|I Love Rock 'n' Roll|r
1982|Survivor|Eye of the Tiger|r
1982|Toto|Africa
1982|Michael Jackson|Billie Jean
1982|Michael Jackson|Thriller
1982|Dexys Midnight Runners|Come On Eileen
1982|Iron Maiden|The Number of the Beast|r
1982|Iron Maiden|Run to the Hills|r
1983|Eurythmics|Sweet Dreams (Are Made of This)
1983|Cyndi Lauper|Girls Just Want to Have Fun
1983|The Police|Every Breath You Take
1983|Bonnie Tyler|Total Eclipse of the Heart
1983|David Bowie|Let's Dance
1983|Billy Joel|Uptown Girl
1983|Culture Club|Karma Chameleon
1983|U2|Sunday Bloody Sunday|r
1983|Billy Idol|Rebel Yell|r
1983|ZZ Top|Gimme All Your Lovin'|r
1984|Alphaville|Big in Japan
1984|Alphaville|Forever Young
1984|Queen|Radio Ga Ga
1984|Prince|Purple Rain
1984|Wham!|Wake Me Up Before You Go-Go
1984|Wham!|Last Christmas
1984|Foreigner|I Want to Know What Love Is|r
1984|Laura Branigan|Self Control
1984|Bryan Adams|Summer of '69|r
1984|Bruce Springsteen|Born in the U.S.A.|r
1984|Madonna|Like a Virgin
1984|Scorpions|Rock You Like a Hurricane|r
1984|Stevie Wonder|I Just Called to Say I Love You
1984|Ray Parker Jr.|Ghostbusters
1984|Tina Turner|What's Love Got to Do with It
1984|Kenny Loggins|Footloose
1984|Talk Talk|Such a Shame
1984|Twisted Sister|We're Not Gonna Take It|r
1985|a-ha|Take On Me
1985|Dire Straits|Money for Nothing|r
1985|Modern Talking|Cheri, Cheri Lady
1985|Simple Minds|Don't You (Forget About Me)
1985|Tears for Fears|Everybody Wants to Rule the World
1986|Europe|The Final Countdown|r
1986|Bon Jovi|Livin' on a Prayer|r
1986|The Bangles|Walk Like an Egyptian
1986|Metallica|Master of Puppets|r
1986|Berlin|Take My Breath Away
1987|Rick Astley|Never Gonna Give You Up
1987|Whitney Houston|I Wanna Dance with Somebody
1987|Guns N' Roses|Sweet Child o' Mine|r
1987|Guns N' Roses|Paradise City|r
1987|U2|With or Without You|r
1987|Bill Medley & Jennifer Warnes|(I've Had) The Time of My Life
1987|Def Leppard|Pour Some Sugar on Me|r
1987|Michael Jackson|Smooth Criminal
1987|George Michael|Faith
1987|Pet Shop Boys|It's a Sin
1988|Tracy Chapman|Fast Car
1988|Bobby McFerrin|Don't Worry, Be Happy
1988|The Proclaimers|I'm Gonna Be (500 Miles)
1988|Metallica|One|r
1989|Madonna|Like a Prayer
1989|Alice Cooper|Poison|r
1989|Kaoma|Lambada
1989|Billy Joel|We Didn't Start the Fire
1989|Technotronic|Pump Up the Jam
1989|The B-52's|Love Shack
1989|Phil Collins|Another Day in Paradise
1989|Tom Petty|Free Fallin'|r
1989|Depeche Mode|Personal Jesus
1990|Depeche Mode|Enjoy the Silence
1990|MC Hammer|U Can't Touch This
1990|Sinéad O'Connor|Nothing Compares 2 U
1990|Scorpions|Wind of Change|r
1990|AC/DC|Thunderstruck|r
1990|Snap!|The Power
1991|Nirvana|Smells Like Teen Spirit|r
1991|R.E.M.|Losing My Religion|r
1991|Metallica|Nothing Else Matters|r
1991|Metallica|Enter Sandman|r
1991|Bryan Adams|(Everything I Do) I Do It for You
1991|Michael Jackson|Black or White
1991|Queen|The Show Must Go On|r
1991|Roxette|Joyride
1991|Guns N' Roses|November Rain|r
1991|Red Hot Chili Peppers|Under the Bridge|r
1991|Pearl Jam|Alive|r
1992|Whitney Houston|I Will Always Love You
1992|Snap!|Rhythm Is a Dancer
1992|Dr. Alban|It's My Life
1992|Rage Against the Machine|Killing in the Name|r
1992|Ace of Base|All That She Wants
1992|Radiohead|Creep|r
1992|Eric Clapton|Tears in Heaven
1992|4 Non Blondes|What's Up?|r
1992|Iron Maiden|Fear of the Dark|r
1993|Haddaway|What Is Love
1993|Aerosmith|Cryin'|r
1993|Meat Loaf|I'd Do Anything for Love (But I Won't Do That)|r
1993|2 Unlimited|No Limit
1993|Ace of Base|The Sign
1993|Culture Beat|Mr. Vain
1993|Corona|The Rhythm of the Night
1994|The Cranberries|Zombie|r
1994|Green Day|Basket Case|r
1994|Bon Jovi|Always|r
1994|Mariah Carey|All I Want for Christmas Is You
1994|Rednex|Cotton Eye Joe
1994|Scatman John|Scatman
1995|Coolio|Gangsta's Paradise
1995|Oasis|Wonderwall|r
1995|Take That|Back for Good
1995|Shaggy|Boombastic
1995|Michael Jackson|Earth Song
1995|La Bouche|Be My Lover
1995|Alanis Morissette|Ironic|r
1996|Spice Girls|Wannabe
1996|Fugees|Killing Me Softly
1996|The Prodigy|Firestarter
1996|Blackstreet|No Diggity
1996|Toni Braxton|Un-Break My Heart
1997|Aqua|Barbie Girl
1997|Hanson|MMMBop
1997|Natalie Imbruglia|Torn
1997|Backstreet Boys|Everybody (Backstreet's Back)
1997|The Verve|Bitter Sweet Symphony|r
1997|Céline Dion|My Heart Will Go On
1997|Chumbawamba|Tubthumping
1997|Daft Punk|Around the World
1997|Foo Fighters|Everlong|r
1997|Robbie Williams|Angels
1998|Britney Spears|...Baby One More Time
1998|Cher|Believe
1998|Aerosmith|I Don't Want to Miss a Thing|r
1998|Goo Goo Dolls|Iris|r
1998|The Offspring|Pretty Fly (For a White Guy)|r
1998|Madonna|Frozen
1998|Stardust|Music Sounds Better with You
1998|Vengaboys|Boom, Boom, Boom, Boom!!
1998|Korn|Freak on a Leash|r
1999|Backstreet Boys|I Want It That Way
1999|Lou Bega|Mambo No. 5
1999|Red Hot Chili Peppers|Californication|r
1999|Christina Aguilera|Genie in a Bottle
1999|Ricky Martin|Livin' la Vida Loca
1999|Santana|Smooth
1999|TLC|No Scrubs
1999|Bloodhound Gang|The Bad Touch
1999|blink-182|All the Small Things|r
2000|Linkin Park|In the End|r
2000|Eminem|The Real Slim Shady
2000|Britney Spears|Oops!... I Did It Again
2000|*NSYNC|Bye Bye Bye
2000|Bon Jovi|It's My Life|r
2000|Coldplay|Yellow
2000|Limp Bizkit|Rollin'|r
2000|Papa Roach|Last Resort|r
2000|Daft Punk|One More Time
2000|Anastacia|I'm Outta Love
2000|Wheatus|Teenage Dirtbag|r
2000|Modjo|Lady (Hear Me Tonight)
2001|Kylie Minogue|Can't Get You Out of My Head
2001|Shakira|Whenever, Wherever
2001|System of a Down|Chop Suey!|r
2001|Nickelback|How You Remind Me|r
2001|Gorillaz|Clint Eastwood
2001|P!nk|Get the Party Started
2002|Eminem|Lose Yourself
2002|Avril Lavigne|Complicated
2002|Las Ketchup|The Ketchup Song
2002|t.A.T.u.|All the Things She Said
2002|Coldplay|The Scientist
2002|Robbie Williams|Feel
2003|Beyoncé|Crazy in Love
2003|OutKast|Hey Ya!
2003|The White Stripes|Seven Nation Army|r
2003|Evanescence|Bring Me to Life|r
2003|50 Cent|In da Club
2003|Linkin Park|Numb|r
2003|Black Eyed Peas|Where Is the Love?
2003|The Killers|Mr. Brightside|r
2003|O-Zone|Dragostea Din Tei
2003|The Rasmus|In the Shadows|r
2004|Green Day|Boulevard of Broken Dreams|r
2004|Green Day|American Idiot|r
2004|Usher|Yeah!
2004|Eric Prydz|Call on Me
2004|Franz Ferdinand|Take Me Out|r
2004|Kelly Clarkson|Since U Been Gone
2004|Nightwish|Nemo|r
2004|Slipknot|Duality|r
2005|Gorillaz|Feel Good Inc.
2005|The Pussycat Dolls|Don't Cha
2005|Madonna|Hung Up
2005|Coldplay|Fix You
2005|Daniel Powter|Bad Day
2005|Foo Fighters|Best of You|r
2005|Bob Sinclar|Love Generation
2006|Gnarls Barkley|Crazy
2006|Shakira|Hips Don't Lie
2006|Muse|Supermassive Black Hole|r
2006|My Chemical Romance|Welcome to the Black Parade|r
2006|Nelly Furtado|Maneater
2006|Amy Winehouse|Rehab
2006|Amy Winehouse|Back to Black
2006|Justin Timberlake|SexyBack
2006|Lordi|Hard Rock Hallelujah|r
2006|Billy Talent|Fallen Leaves|r
2007|MIKA|Grace Kelly
2007|Rihanna|Umbrella
2007|Foo Fighters|The Pretender|r
2007|Avril Lavigne|Girlfriend
2007|Leona Lewis|Bleeding Love
2007|Kanye West|Stronger
2008|Coldplay|Viva la Vida
2008|Lady Gaga|Poker Face
2008|Katy Perry|I Kissed a Girl
2008|Katy Perry|Hot N Cold
2008|Kings of Leon|Sex on Fire|r
2008|Beyoncé|Single Ladies (Put a Ring on It)
2008|Jason Mraz|I'm Yours
2008|Volbeat|Still Counting|r
2009|Lady Gaga|Bad Romance
2009|Black Eyed Peas|I Gotta Feeling
2009|Owl City|Fireflies
2009|Edward Maya|Stereo Love
2009|Kesha|TiK ToK
2009|Stromae|Alors on danse
2010|Adele|Rolling in the Deep
2010|Bruno Mars|Just the Way You Are
2010|Shakira|Waka Waka (This Time for Africa)
2010|Katy Perry|Firework
2010|Rihanna|Only Girl (In the World)
2010|Taio Cruz|Dynamite
2010|Eminem|Love the Way You Lie
2010|Lena|Satellite
2011|Adele|Someone Like You
2011|LMFAO|Party Rock Anthem
2011|Gotye|Somebody That I Used to Know
2011|Maroon 5|Moves Like Jagger
2011|Coldplay|Paradise
2011|Avicii|Levels
2011|Lana Del Rey|Video Games
2011|David Guetta|Titanium
2011|Carly Rae Jepsen|Call Me Maybe
2012|PSY|Gangnam Style
2012|Macklemore & Ryan Lewis|Thrift Shop
2012|Taylor Swift|I Knew You Were Trouble
2012|Rihanna|Diamonds
2012|Imagine Dragons|Radioactive|r
2012|Swedish House Mafia|Don't You Worry Child
2012|Passenger|Let Her Go
2013|Avicii|Wake Me Up
2013|Daft Punk|Get Lucky
2013|Miley Cyrus|Wrecking Ball
2013|Pharrell Williams|Happy
2013|Lorde|Royals
2013|Robin Thicke|Blurred Lines
2013|John Legend|All of Me
2013|Arctic Monkeys|Do I Wanna Know?|r
2013|OneRepublic|Counting Stars
2013|Hozier|Take Me to Church
2014|Mark Ronson|Uptown Funk
2014|Ed Sheeran|Thinking Out Loud
2014|Taylor Swift|Shake It Off
2014|Sia|Chandelier
2014|Meghan Trainor|All About That Bass
2014|Sam Smith|Stay with Me
2014|WALK THE MOON|Shut Up and Dance
2015|Adele|Hello
2015|Justin Bieber|Sorry
2015|Major Lazer|Lean On
2015|The Weeknd|Can't Feel My Face
2015|Twenty One Pilots|Stressed Out
2015|Alan Walker|Faded
2015|Disturbed|The Sound of Silence|r
2015|Drake|Hotline Bling
2016|The Weeknd|Starboy
2016|Rag'n'Bone Man|Human
2016|The Chainsmokers|Closer
2016|Justin Timberlake|Can't Stop the Feeling!
2016|Clean Bandit|Rockabye
2016|Volbeat|For Evigt|r
2017|Ed Sheeran|Shape of You
2017|Ed Sheeran|Perfect
2017|Luis Fonsi|Despacito
2017|Imagine Dragons|Believer|r
2017|Portugal. The Man|Feel It Still
2017|Dua Lipa|New Rules
2017|Camila Cabello|Havana
2018|Lady Gaga|Shallow
2018|Ariana Grande|thank u, next
2018|Calvin Harris|One Kiss
2019|Billie Eilish|bad guy
2019|The Weeknd|Blinding Lights
2019|Tones and I|Dance Monkey
2019|Harry Styles|Watermelon Sugar
2020|Dua Lipa|Levitating
2020|BTS|Dynamite
2020|Glass Animals|Heat Waves
2020|AC/DC|Shot in the Dark|r
2021|Olivia Rodrigo|drivers license
2021|Olivia Rodrigo|good 4 u
2021|Måneskin|I WANNA BE YOUR SLAVE|r
2021|Ed Sheeran|Bad Habits
2021|Adele|Easy on Me
2021|Elton John & Dua Lipa|Cold Heart
2022|Harry Styles|As It Was
2022|Taylor Swift|Anti-Hero
2022|David Guetta & Bebe Rexha|I'm Good (Blue)
2023|Miley Cyrus|Flowers
2023|Dua Lipa|Dance the Night
2023|The Rolling Stones|Angry|r
2023|Doja Cat|Paint the Town Red
2024|Sabrina Carpenter|Espresso
2024|Billie Eilish|BIRDS OF A FEATHER
2024|Linkin Park|The Emptiness Machine|r
2024|Benson Boone|Beautiful Things
2024|ROSÉ & Bruno Mars|APT.
2024|Lady Gaga & Bruno Mars|Die With A Smile
2025|Alex Warren|Ordinary
2025|Lady Gaga|Abracadabra
1974|Udo Jürgens|Griechischer Wein|d
1979|Dschinghis Khan|Dschinghis Khan|d
1980|Peter Maffay|Über sieben Brücken musst du gehn|d
1981|Spider Murphy Gang|Skandal im Sperrbezirk|d
1981|Falco|Der Kommissar|d
1982|Udo Jürgens|Ich war noch niemals in New York|d
1982|Trio|Da Da Da|d
1982|Nicole|Ein bisschen Frieden|d
1982|Hubert Kah|Sternenhimmel|d
1982|Markus|Ich will Spaß|d
1982|Peter Schilling|Major Tom (Völlig losgelöst)|d
1983|Nena|99 Luftballons|d
1983|Geier Sturzflug|Bruttosozialprodukt|d
1983|Udo Lindenberg|Sonderzug nach Pankow|d
1984|Nena|Irgendwie, irgendwo, irgendwann|d
1984|Herbert Grönemeyer|Männer|d
1984|Herbert Grönemeyer|Flugzeuge im Bauch|d
1984|Klaus Lage|1000 und 1 Nacht|d
1985|Falco|Rock Me Amadeus|d
1985|Falco|Jeanny|d
1985|Münchener Freiheit|Ohne Dich|d
1986|Udo Lindenberg|Horizont|d
1988|Die Toten Hosen|Hier kommt Alex|dr
1988|Die Ärzte|Westerland|dr
1990|Matthias Reim|Verdammt, ich lieb' dich|d
1991|Die Prinzen|Millionär|d
1992|Die Fantastischen Vier|Die da!?!|d
1993|Die Prinzen|Alles nur geklaut|d
1993|Die Ärzte|Schrei nach Liebe|dr
1994|Lucilectric|Mädchen|d
1995|Fettes Brot|Nordisch by Nature|d
1996|Fettes Brot|Jein|d
1996|Blümchen|Boomerang|d
1996|Die Toten Hosen|Zehn kleine Jägermeister|dr
1997|Tic Tac Toe|Warum?|d
1997|Rammstein|Engel|dr
1997|Rammstein|Du hast|dr
1998|Die Ärzte|Männer sind Schweine|dr
1998|Guildo Horn|Guildo hat euch lieb|d
1999|Stefan Raab|Maschen-Draht-Zaun|d
1999|Echt|Du trägst keine Liebe in dir|d
2001|Rammstein|Sonne|dr
2001|Seeed|Dickes B|d
2002|Sportfreunde Stiller|Ein Kompliment|d
2002|Herbert Grönemeyer|Mensch|d
2003|Wir sind Helden|Müssen nur wollen|d
2004|Juli|Perfekte Welle|d
2004|Silbermond|Symphonie|d
2004|Rammstein|Amerika|dr
2004|Sido|Mein Block|d
2005|Tokio Hotel|Durch den Monsun|dr
2005|Fettes Brot|Emanuela|d
2005|Xavier Naidoo|Dieser Weg|d
2006|Silbermond|Das Beste|d
2006|Deichkind|Remmidemmi|d
2006|Rosenstolz|Ich bin ich|d
2007|Ich + Ich|Vom selben Stern|d
2007|Die Ärzte|Junge|dr
2007|Culcha Candela|Hamma!|d
2008|Peter Fox|Haus am See|d
2008|Peter Fox|Alles neu|d
2009|Silbermond|Irgendwas bleibt|d
2010|Unheilig|Geboren um zu leben|d
2011|Tim Bendzko|Nur noch kurz die Welt retten|d
2011|Frida Gold|Wovon sollen wir träumen|d
2011|Andreas Bourani|Nur in meinem Kopf|d
2012|Die Toten Hosen|Tage wie diese|dr
2012|Deichkind|Leider geil|d
2012|Kraftklub|Songs für Liam|dr
2013|Helene Fischer|Atemlos durch die Nacht|d
2013|Adel Tawil|Lieder|d
2014|Andreas Bourani|Auf uns|d
2014|Mark Forster|Au Revoir|d
2014|Cro|Traum|d
2014|Marteria|Kids (2 Finger an den Kopf)|d
2014|Wanda|Bologna|d
2015|Namika|Lieblingsmensch|d
2015|Glasperlenspiel|Geiles Leben|d
2015|Sido|Astronaut|d
2016|Max Giesinger|80 Millionen|d
2016|Mark Forster|Chöre|d
2016|AnnenMayKantereit|Pocahontas|d
2017|Bausa|Was du Liebe nennst|d
2018|Namika|Je ne parle pas français|d
2019|Apache 207|Roller|d
2019|Capital Bra|Cherry Lady|d
2019|Rammstein|Deutschland|dr
2022|DJ Robin & Schürze|Layla|d
2022|Nina Chuba|Wildberry Lillet|d
2022|Peter Fox|Zukunft Pink|d
2023|Apache 207 & Udo Lindenberg|Komet|d
2023|Ski Aggu|Friesenjung|d`.split("\n").map(function(l){var p=l.split("|"),f=p[3]||"";return{y:Number(p[0]),a:p[1],t:p[2],d:f.indexOf("d")>=0,r:f.indexOf("r")>=0}});
