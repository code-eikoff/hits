// Jahr|Interpret|Titel|Merkmale. Jahr = erste Veröffentlichung.
// Merkmale: d deutsch, r Rock/Metal, h Hip-Hop, e Dance/Techno, p Party/Schlager, f Film/Serie, l lustig,
//           w Weihnachten (nur wenn gewählt), x Ü18 (nur wenn gewählt), xn = Ü18, darf aber auch normal vorkommen
// Neue Songs immer ganz unten ergänzen, sonst verrutschen gespeicherte Karten.
var SONGS=`1961|Ben E. King|Stand by Me
1961|Elvis Presley|Can't Help Falling in Love
1963|The Beatles|I Want to Hold Your Hand
1963|Johnny Cash|Ring of Fire
1964|The Animals|The House of the Rising Sun|r
1964|Roy Orbison|Oh, Pretty Woman|f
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
1968|Steppenwolf|Born to Be Wild|rf
1968|Otis Redding|(Sittin' On) The Dock of the Bay
1968|Marvin Gaye|I Heard It Through the Grapevine
1969|Creedence Clearwater Revival|Bad Moon Rising|r
1969|Neil Diamond|Sweet Caroline|p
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
1974|Carl Douglas|Kung Fu Fighting|l
1975|Queen|Bohemian Rhapsody|r
1975|Aerosmith|Walk This Way|r
1975|ABBA|Mamma Mia
1975|Pink Floyd|Wish You Were Here|r
1975|Bruce Springsteen|Born to Run|r
1976|ABBA|Dancing Queen
1976|Boston|More Than a Feeling|r
1976|Eagles|Hotel California|r
1976|Boney M.|Daddy Cool|p
1976|Blue Öyster Cult|(Don't Fear) The Reaper|r
1977|Queen|We Are the Champions|r
1977|Queen|We Will Rock You|r
1977|Bee Gees|Stayin' Alive|f
1977|Fleetwood Mac|Dreams
1977|David Bowie|Heroes
1977|Donna Summer|I Feel Love|e
1977|Ram Jam|Black Betty|r
1978|Gloria Gaynor|I Will Survive
1978|Village People|Y.M.C.A.|p
1978|Toto|Hold the Line|r
1978|Dire Straits|Sultans of Swing|r
1978|Boney M.|Rasputin|p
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
1982|Survivor|Eye of the Tiger|rf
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
1984|Wham!|Last Christmas|w
1984|Foreigner|I Want to Know What Love Is|r
1984|Laura Branigan|Self Control
1984|Bryan Adams|Summer of '69|r
1984|Bruce Springsteen|Born in the U.S.A.|r
1984|Madonna|Like a Virgin
1984|Scorpions|Rock You Like a Hurricane|r
1984|Stevie Wonder|I Just Called to Say I Love You
1984|Ray Parker Jr.|Ghostbusters|f
1984|Tina Turner|What's Love Got to Do with It
1984|Kenny Loggins|Footloose|f
1984|Talk Talk|Such a Shame
1984|Twisted Sister|We're Not Gonna Take It|r
1985|a-ha|Take On Me
1985|Dire Straits|Money for Nothing|r
1985|Modern Talking|Cheri, Cheri Lady
1985|Simple Minds|Don't You (Forget About Me)|f
1985|Tears for Fears|Everybody Wants to Rule the World
1986|Europe|The Final Countdown|r
1986|Bon Jovi|Livin' on a Prayer|r
1986|The Bangles|Walk Like an Egyptian
1986|Metallica|Master of Puppets|r
1986|Berlin|Take My Breath Away|f
1987|Rick Astley|Never Gonna Give You Up|l
1987|Whitney Houston|I Wanna Dance with Somebody
1987|Guns N' Roses|Sweet Child o' Mine|r
1987|Guns N' Roses|Paradise City|r
1987|U2|With or Without You|r
1987|Bill Medley & Jennifer Warnes|(I've Had) The Time of My Life|f
1987|Def Leppard|Pour Some Sugar on Me|r
1987|Michael Jackson|Smooth Criminal
1987|George Michael|Faith
1987|Pet Shop Boys|It's a Sin|e
1988|Tracy Chapman|Fast Car
1988|Bobby McFerrin|Don't Worry, Be Happy
1988|The Proclaimers|I'm Gonna Be (500 Miles)
1988|Metallica|One|r
1989|Madonna|Like a Prayer
1989|Alice Cooper|Poison|r
1989|Kaoma|Lambada|p
1989|Billy Joel|We Didn't Start the Fire
1989|Technotronic|Pump Up the Jam|e
1989|The B-52's|Love Shack
1989|Phil Collins|Another Day in Paradise
1989|Tom Petty|Free Fallin'|r
1989|Depeche Mode|Personal Jesus
1990|Depeche Mode|Enjoy the Silence
1990|MC Hammer|U Can't Touch This|h
1990|Sinéad O'Connor|Nothing Compares 2 U
1990|Scorpions|Wind of Change|r
1990|AC/DC|Thunderstruck|r
1990|Snap!|The Power|e
1991|Nirvana|Smells Like Teen Spirit|r
1991|R.E.M.|Losing My Religion|r
1991|Metallica|Nothing Else Matters|r
1991|Metallica|Enter Sandman|r
1991|Bryan Adams|(Everything I Do) I Do It for You|f
1991|Michael Jackson|Black or White
1991|Queen|The Show Must Go On|r
1991|Roxette|Joyride
1991|Guns N' Roses|November Rain|r
1991|Red Hot Chili Peppers|Under the Bridge|r
1991|Pearl Jam|Alive|r
1992|Whitney Houston|I Will Always Love You|f
1992|Snap!|Rhythm Is a Dancer|e
1992|Dr. Alban|It's My Life
1992|Rage Against the Machine|Killing in the Name|r
1992|Ace of Base|All That She Wants|e
1992|Radiohead|Creep|r
1992|Eric Clapton|Tears in Heaven
1992|4 Non Blondes|What's Up?|r
1992|Iron Maiden|Fear of the Dark|r
1993|Haddaway|What Is Love|e
1993|Aerosmith|Cryin'|r
1993|Meat Loaf|I'd Do Anything for Love (But I Won't Do That)|r
1993|2 Unlimited|No Limit|e
1993|Ace of Base|The Sign
1993|Culture Beat|Mr. Vain|e
1993|Corona|The Rhythm of the Night|e
1994|The Cranberries|Zombie|r
1994|Green Day|Basket Case|r
1994|Bon Jovi|Always|r
1994|Mariah Carey|All I Want for Christmas Is You|w
1994|Rednex|Cotton Eye Joe|pl
1994|Scatman John|Scatman|l
1995|Coolio|Gangsta's Paradise|hf
1995|Oasis|Wonderwall|r
1995|Take That|Back for Good
1995|Shaggy|Boombastic
1995|Michael Jackson|Earth Song
1995|La Bouche|Be My Lover|e
1995|Alanis Morissette|Ironic|r
1996|Spice Girls|Wannabe
1996|Fugees|Killing Me Softly|h
1996|The Prodigy|Firestarter|e
1996|Blackstreet|No Diggity|h
1996|Toni Braxton|Un-Break My Heart
1997|Aqua|Barbie Girl|pl
1997|Hanson|MMMBop
1997|Natalie Imbruglia|Torn
1997|Backstreet Boys|Everybody (Backstreet's Back)
1997|The Verve|Bitter Sweet Symphony|r
1997|Céline Dion|My Heart Will Go On|f
1997|Chumbawamba|Tubthumping
1997|Daft Punk|Around the World|e
1997|Foo Fighters|Everlong|r
1997|Robbie Williams|Angels
1998|Britney Spears|...Baby One More Time
1998|Cher|Believe|e
1998|Aerosmith|I Don't Want to Miss a Thing|rf
1998|Goo Goo Dolls|Iris|r
1998|The Offspring|Pretty Fly (For a White Guy)|r
1998|Madonna|Frozen
1998|Stardust|Music Sounds Better with You|e
1998|Vengaboys|Boom, Boom, Boom, Boom!!|ep
1998|Korn|Freak on a Leash|r
1999|Backstreet Boys|I Want It That Way
1999|Lou Bega|Mambo No. 5|pl
1999|Red Hot Chili Peppers|Californication|r
1999|Christina Aguilera|Genie in a Bottle
1999|Ricky Martin|Livin' la Vida Loca
1999|Santana|Smooth
1999|TLC|No Scrubs
1999|Bloodhound Gang|The Bad Touch|lxn
1999|blink-182|All the Small Things|r
2000|Linkin Park|In the End|r
2000|Eminem|The Real Slim Shady|h
2000|Britney Spears|Oops!... I Did It Again
2000|*NSYNC|Bye Bye Bye
2000|Bon Jovi|It's My Life|r
2000|Coldplay|Yellow
2000|Limp Bizkit|Rollin'|r
2000|Papa Roach|Last Resort|r
2000|Daft Punk|One More Time|e
2000|Anastacia|I'm Outta Love
2000|Wheatus|Teenage Dirtbag|r
2000|Modjo|Lady (Hear Me Tonight)|e
2001|Kylie Minogue|Can't Get You Out of My Head
2001|Shakira|Whenever, Wherever
2001|System of a Down|Chop Suey!|r
2001|Nickelback|How You Remind Me|r
2001|Gorillaz|Clint Eastwood|h
2001|P!nk|Get the Party Started
2002|Eminem|Lose Yourself|hf
2002|Avril Lavigne|Complicated
2002|Las Ketchup|The Ketchup Song|pl
2002|t.A.T.u.|All the Things She Said
2002|Coldplay|The Scientist
2002|Robbie Williams|Feel
2003|Beyoncé|Crazy in Love
2003|OutKast|Hey Ya!|h
2003|The White Stripes|Seven Nation Army|r
2003|Evanescence|Bring Me to Life|r
2003|50 Cent|In da Club|h
2003|Linkin Park|Numb|r
2003|Black Eyed Peas|Where Is the Love?
2003|The Killers|Mr. Brightside|r
2003|O-Zone|Dragostea Din Tei|pl
2003|The Rasmus|In the Shadows|r
2004|Green Day|Boulevard of Broken Dreams|r
2004|Green Day|American Idiot|r
2004|Usher|Yeah!|h
2004|Eric Prydz|Call on Me|e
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
2005|Bob Sinclar|Love Generation|e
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
2007|Kanye West|Stronger|h
2008|Coldplay|Viva la Vida
2008|Lady Gaga|Poker Face
2008|Katy Perry|I Kissed a Girl
2008|Katy Perry|Hot N Cold
2008|Kings of Leon|Sex on Fire|r
2008|Beyoncé|Single Ladies (Put a Ring on It)
2008|Jason Mraz|I'm Yours
2008|Volbeat|Still Counting|r
2009|Lady Gaga|Bad Romance
2009|Black Eyed Peas|I Gotta Feeling|p
2009|Owl City|Fireflies
2009|Edward Maya|Stereo Love|e
2009|Kesha|TiK ToK
2009|Stromae|Alors on danse
2010|Adele|Rolling in the Deep
2010|Bruno Mars|Just the Way You Are
2010|Shakira|Waka Waka (This Time for Africa)
2010|Katy Perry|Firework
2010|Rihanna|Only Girl (In the World)
2010|Taio Cruz|Dynamite
2010|Eminem|Love the Way You Lie|h
2010|Lena|Satellite
2011|Adele|Someone Like You
2011|LMFAO|Party Rock Anthem|p
2011|Gotye|Somebody That I Used to Know
2011|Maroon 5|Moves Like Jagger
2011|Coldplay|Paradise
2011|Avicii|Levels|e
2011|Lana Del Rey|Video Games
2011|David Guetta|Titanium|e
2011|Carly Rae Jepsen|Call Me Maybe
2012|PSY|Gangnam Style|l
2012|Macklemore & Ryan Lewis|Thrift Shop|h
2012|Taylor Swift|I Knew You Were Trouble
2012|Rihanna|Diamonds
2012|Imagine Dragons|Radioactive|r
2012|Swedish House Mafia|Don't You Worry Child|e
2012|Passenger|Let Her Go
2013|Avicii|Wake Me Up|e
2013|Daft Punk|Get Lucky
2013|Miley Cyrus|Wrecking Ball
2013|Pharrell Williams|Happy|f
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
2015|Major Lazer|Lean On|e
2015|The Weeknd|Can't Feel My Face
2015|Twenty One Pilots|Stressed Out
2015|Alan Walker|Faded|e
2015|Disturbed|The Sound of Silence|r
2015|Drake|Hotline Bling|h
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
2018|Lady Gaga|Shallow|f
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
2022|David Guetta & Bebe Rexha|I'm Good (Blue)|e
2023|Miley Cyrus|Flowers
2023|Dua Lipa|Dance the Night|f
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
1974|Udo Jürgens|Griechischer Wein|dp
1979|Dschinghis Khan|Dschinghis Khan|dp
1980|Peter Maffay|Über sieben Brücken musst du gehn|d
1981|Spider Murphy Gang|Skandal im Sperrbezirk|dpxn
1981|Falco|Der Kommissar|d
1982|Udo Jürgens|Ich war noch niemals in New York|dp
1982|Trio|Da Da Da|dl
1982|Nicole|Ein bisschen Frieden|d
1982|Hubert Kah|Sternenhimmel|d
1982|Markus|Ich will Spaß|dp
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
1990|Matthias Reim|Verdammt, ich lieb' dich|dp
1991|Die Prinzen|Millionär|d
1992|Die Fantastischen Vier|Die da!?!|dh
1993|Die Prinzen|Alles nur geklaut|d
1993|Die Ärzte|Schrei nach Liebe|dr
1994|Lucilectric|Mädchen|d
1995|Fettes Brot|Nordisch by Nature|dh
1996|Fettes Brot|Jein|dh
1996|Blümchen|Boomerang|de
1996|Die Toten Hosen|Zehn kleine Jägermeister|drpl
1997|Tic Tac Toe|Warum?|d
1997|Rammstein|Engel|dr
1997|Rammstein|Du hast|dr
1998|Die Ärzte|Männer sind Schweine|drl
1998|Guildo Horn|Guildo hat euch lieb|dl
1999|Stefan Raab|Maschen-Draht-Zaun|dl
1999|Echt|Du trägst keine Liebe in dir|d
2001|Rammstein|Sonne|dr
2001|Seeed|Dickes B|dh
2002|Sportfreunde Stiller|Ein Kompliment|d
2002|Herbert Grönemeyer|Mensch|d
2003|Wir sind Helden|Müssen nur wollen|d
2004|Juli|Perfekte Welle|d
2004|Silbermond|Symphonie|d
2004|Rammstein|Amerika|dr
2004|Sido|Mein Block|dh
2005|Tokio Hotel|Durch den Monsun|dr
2005|Fettes Brot|Emanuela|dh
2005|Xavier Naidoo|Dieser Weg|d
2006|Silbermond|Das Beste|d
2006|Deichkind|Remmidemmi|dh
2006|Rosenstolz|Ich bin ich|d
2007|Ich + Ich|Vom selben Stern|d
2007|Die Ärzte|Junge|dr
2007|Culcha Candela|Hamma!|dhl
2008|Peter Fox|Haus am See|dh
2008|Peter Fox|Alles neu|dh
2009|Silbermond|Irgendwas bleibt|d
2010|Unheilig|Geboren um zu leben|d
2011|Tim Bendzko|Nur noch kurz die Welt retten|d
2011|Frida Gold|Wovon sollen wir träumen|d
2011|Andreas Bourani|Nur in meinem Kopf|d
2012|Die Toten Hosen|Tage wie diese|dr
2012|Deichkind|Leider geil|dhl
2012|Kraftklub|Songs für Liam|dr
2013|Helene Fischer|Atemlos durch die Nacht|dp
2013|Adel Tawil|Lieder|d
2014|Andreas Bourani|Auf uns|d
2014|Mark Forster|Au Revoir|d
2014|Cro|Traum|dh
2014|Marteria|Kids (2 Finger an den Kopf)|dh
2014|Wanda|Bologna|d
2015|Namika|Lieblingsmensch|d
2015|Glasperlenspiel|Geiles Leben|d
2015|Sido|Astronaut|dh
2016|Max Giesinger|80 Millionen|d
2016|Mark Forster|Chöre|d
2016|AnnenMayKantereit|Pocahontas|d
2017|Bausa|Was du Liebe nennst|dh
2018|Namika|Je ne parle pas français|d
2019|Apache 207|Roller|dh
2019|Capital Bra|Cherry Lady|dh
2019|Rammstein|Deutschland|dr
2022|DJ Robin & Schürze|Layla|dp
2022|Nina Chuba|Wildberry Lillet|dh
2022|Peter Fox|Zukunft Pink|d
2023|Apache 207 & Udo Lindenberg|Komet|dh
2023|Ski Aggu|Friesenjung|del
1964|Shirley Bassey|Goldfinger|f
1965|Drafi Deutscher|Marmor, Stein und Eisen bricht|dp
1968|Simon & Garfunkel|Mrs. Robinson|f
1969|Michael Holm|Mendocino|dp
1971|Tony Marshall|Schöne Maid|dp
1972|Heino|Blau blüht der Enzian|dp
1972|Rex Gildo|Fiesta Mexicana|dp
1972|Jürgen Marcus|Eine neue Liebe ist wie ein neues Leben|dp
1972|Christian Anders|Es fährt ein Zug nach Nirgendwo|dp
1973|Paul McCartney & Wings|Live and Let Die|f
1974|Kraftwerk|Autobahn|de
1975|Rudi Carrell|Wann wird's mal wieder richtig Sommer|dpl
1975|Mike Krüger|Mein Gott, Walther|dl
1975|Marianne Rosenberg|Er gehört zu mir|dp
1976|Jürgen Drews|Ein Bett im Kornfeld|dp
1976|Costa Cordalis|Anita|dp
1977|Howard Carpendale|Ti amo|dp
1978|Kraftwerk|Das Model|de
1978|Gebrüder Blattschuss|Kreuzberger Nächte|dpl
1978|John Travolta & Olivia Newton-John|You're the One That I Want|fp
1978|John Travolta & Olivia Newton-John|Summer Nights|f
1979|Monty Python|Always Look on the Bright Side of Life|fl
1979|The Sugarhill Gang|Rapper's Delight|h
1979|Dschinghis Khan|Moskau|dp
1980|Mike Krüger|Der Nippel|dl
1980|Roland Kaiser|Santa Maria|dp
1980|Truck Stop|Der wilde, wilde Westen|dp
1981|Gottlieb Wendehals|Polonäse Blankenese|dpl
1981|Roland Kaiser|Dich zu lieben|dp
1981|Vangelis|Chariots of Fire|f
1982|Grandmaster Flash & The Furious Five|The Message|h
1983|Irene Cara|What a Feeling|f
1983|Wolfgang Petry|Wahnsinn|dp
1983|Nino de Angelo|Jenseits von Eden|dp
1983|Die Toten Hosen|Eisgekühlter Bommerlunder|drpl
1984|"Weird Al" Yankovic|Eat It|l
1984|Limahl|The NeverEnding Story|f
1984|Harold Faltermeyer|Axel F|f
1984|Howard Carpendale|Hello Again|dp
1984|Roland Kaiser|Joana|dp
1985|Huey Lewis & The News|The Power of Love|f
1985|Duran Duran|A View to a Kill|f
1985|Klaus & Klaus|An der Nordseeküste|dpl
1985|Erste Allgemeine Verunsicherung|Ba-Ba-Banküberfall|dl
1986|Kenny Loggins|Danger Zone|f
1986|Jan Hammer|Crockett's Theme|f
1987|Erste Allgemeine Verunsicherung|Küss die Hand, schöne Frau|dl
1989|Wildecker Herzbuben|Herzilein|dpl
1989|Frank Zander|Hier kommt Kurt|dpl
1989|Guru Josh|Infinity|e
1990|Torfrock|Beinhart|drl
1991|DJ Jazzy Jeff & The Fresh Prince|Summertime|h
1991|Right Said Fred|I'm Too Sexy|l
1992|House of Pain|Jump Around|h
1992|Kris Kross|Jump|h
1992|Vangelis|Conquest of Paradise|f
1992|Captain Hollywood Project|More and More|e
1992|Wolfgang Petry|Verlieben, verloren, vergessen, verzeih'n|dp
1993|Helge Schneider|Katzeklo|dl
1993|Cypress Hill|Insane in the Brain|h
1994|The Notorious B.I.G.|Juicy|h
1994|Elton John|Can You Feel the Love Tonight|f
1994|Elton John|Circle of Life|f
1994|Seal|Kiss from a Rose|f
1994|Scooter|Hyper Hyper|el
1994|Marusha|Somewhere Over the Rainbow|e
1994|Mark 'Oh|Tears Don't Lie|e
1995|The Rembrandts|I'll Be There for You|f
1995|Tina Turner|GoldenEye|f
1995|2Pac|California Love|h
1995|Robert Miles|Children|e
1995|Faithless|Insomnia|e
1995|Dune|Hardcore Vibes|e
1995|Captain Jack|Captain Jack|el
1995|Blümchen|Herz an Herz|de
1995|Die Doofen|Mief|dl
1995|Die Fantastischen Vier|Sie ist weg|dh
1996|"Weird Al" Yankovic|Amish Paradise|l
1997|The Notorious B.I.G.|Hypnotize|h
1997|Will Smith|Men in Black|hf
1997|Will Smith|Gettin' Jiggy Wit It|h
1997|Sash!|Ecuador|e
1997|Bellini|Samba de Janeiro|ep
1998|2Pac|Changes|h
1998|Loona|Bailando|ep
1998|Scooter|How Much Is the Fish?|elp
1998|ATB|9 PM (Till I Come)|e
1998|Fatboy Slim|Right Here, Right Now|e
1998|Liquido|Narcotic|r
1998|Eiffel 65|Blue (Da Ba Dee)|el
1999|Darude|Sandstorm|el
1999|Zombie Nation|Kernkraft 400|e
1999|The Chemical Brothers|Hey Boy Hey Girl|e
1999|Dr. Dre|Still D.R.E.|h
1999|Die Fantastischen Vier|MfG|dh
1999|DJ Ötzi|Anton aus Tirol|dpl
1999|Mickie Krause|Zehn nackte Friseusen|dpl
1999|Jürgen Drews|König von Mallorca|dpl
1999|Phil Collins|You'll Be in My Heart|f
2000|DJ Ötzi|Hey Baby|p
2000|Stefan Raab|Wadde hadde dudde da?|dl
2000|Baha Men|Who Let the Dogs Out|pl
2000|Zlatko & Jürgen|Großer Bruder|dl
2000|OutKast|Ms. Jackson|h
2000|ATC|Around the World (La La La La La)|e
2001|Andrea Berg|Du hast mich tausendmal belogen|dp
2001|Brings|Superjeile Zick|dp
2001|Hermes House Band|Country Roads|p
2001|Samy Deluxe|Weck mich auf|dh
2001|Fettes Brot|Schwule Mädchen|dh
2001|Missy Elliott|Get Ur Freak On|h
2001|Tenacious D|Tribute|rl
2002|Nelly|Dilemma|h
2002|Sean Paul|Get Busy|h
2003|JAY-Z|99 Problems|h
2003|Höhner|Viva Colonia|dp
2004|Snoop Dogg|Drop It Like It's Hot|h
2004|Die Fantastischen Vier|Troy|dh
2004|Schnappi|Schnappi, das kleine Krokodil|dl
2005|Crazy Frog|Axel F|el
2005|Seeed|Ding|dh
2006|"Weird Al" Yankovic|White & Nerdy|l
2006|Seeed|Aufstehn!|dh
2006|Bushido|Von der Skyline zum Bordstein zurück|dh
2007|DJ Ötzi & Nik P.|Ein Stern (... der deinen Namen trägt)|dp
2007|Höhner|Wenn nicht jetzt, wann dann?|dp
2007|Markus Becker|Das rote Pferd|dpl
2007|Gummibär|Ich bin dein Gummibär|dl
2007|Flo Rida|Low|h
2008|Tim Toupet|Fliegerlied (So ein schöner Tag)|dpl
2008|Alexander Marcus|Papaya|dl
2008|Paul Kalkbrenner|Sky and Sand|e
2009|Frauenarzt & Manny Marc|Das geht ab|dp
2009|JAY-Z|Empire State of Mind|h
2010|Money Boy|Dreh den Swag auf|dhl
2010|Wiz Khalifa|Black and Yellow|h
2010|Fettes Brot|Bettina, zieh dir bitte etwas an|dhl
2011|Skrillex|Bangarang|e
2011|Calvin Harris|Feel So Close|e
2012|Adele|Skyfall|f
2012|Sido|Bilder im Kopf|dh
2013|Ylvis|The Fox (What Does the Fox Say?)|l
2013|Idina Menzel|Let It Go|f
2013|Willemijn Verkaik|Lass jetzt los|df
2013|Alligatoah|Willst du|dh
2013|voXXclub|Rock mi|dp
2013|Peter Wackel|Scheiss drauf! (Mallorca ist nur einmal im Jahr)|dpl
2014|Calvin Harris|Summer|e
2014|Lilly Wood & The Prick|Prayer in C|e
2015|Wiz Khalifa|See You Again|hf
2015|Felix Jaehn|Ain't Nobody (Loves Me Better)|e
2015|Robin Schulz|Sugar|e
2015|Andreas Gabalier|Hulapalu|dp
2015|K.I.Z.|Hurra die Welt geht unter|dh
2016|Beginner|Ahnma|dh
2016|Bonez MC & RAF Camora|Palmen aus Plastik|dh
2016|Lorenz Büffel|Johnny Däpp|dpl
2016|PIKOTARO|PPAP|l
2016|Auli'i Cravalho|How Far I'll Go|f
2017|Kendrick Lamar|HUMBLE.|h
2017|Post Malone|rockstar|h
2018|Bonez MC & RAF Camora|500 PS|dh
2018|Die Fantastischen Vier|Zusammen|dh
2018|Travis Scott|SICKO MODE|h
2018|Drake|God's Plan|h
2018|Specktakel|Mama Laudaaa|dpl
2019|Juju|Vermissen|dh
2019|Topic|Breaking Me|e
2019|MEDUZA|Piece of Your Heart|e
2020|Billie Eilish|No Time to Die|f
2020|Purple Disco Machine|Hypnotized|e
2020|Tiësto|The Business|e
2021|Carolina Gaitán|We Don't Talk About Bruno|f
2022|Julian Sommer|Dicht im Flieger|dpl
2022|Domiziana|Ohne Benzin|deh
2024|Kendrick Lamar|Not Like Us|h
2025|HUNTR/X|Golden|f
1963|Andy Williams|It's the Most Wonderful Time of the Year|w
1963|Darlene Love|Christmas (Baby Please Come Home)|w
1963|The Ronettes|Sleigh Ride|w
1970|José Feliciano|Feliz Navidad|w
1971|John Lennon|Happy Xmas (War Is Over)|w
1973|Slade|Merry Xmas Everybody|w
1973|Wizzard|I Wish It Could Be Christmas Everyday|w
1978|Boney M.|Mary's Boy Child|w
1979|Paul McCartney|Wonderful Christmastime|w
1984|Band Aid|Do They Know It's Christmas?|w
1984|Queen|Thank God It's Christmas|w
1985|Shakin' Stevens|Merry Christmas Everyone|w
1986|Chris Rea|Driving Home for Christmas|w
1987|The Pogues|Fairytale of New York|w
1987|Rolf Zuckowski|In der Weihnachtsbäckerei|dw
1994|East 17|Stay Another Day|w
2000|Britney Spears|My Only Wish (This Year)|w
2001|Melanie Thornton|Wonderful Dream (Holidays Are Coming)|w
2010|Coldplay|Christmas Lights|w
2011|Michael Bublé|It's Beginning to Look a Lot Like Christmas|w
2011|Justin Bieber|Mistletoe|w
2013|Kelly Clarkson|Underneath the Tree|w
2013|Leona Lewis|One More Sleep|w
2014|Ariana Grande|Santa Tell Me|w
2017|Sia|Snowman|w
2021|Ed Sheeran & Elton John|Merry Christmas|w
1969|Jane Birkin & Serge Gainsbourg|Je t'aime... moi non plus|x
1973|Marvin Gaye|Let's Get It On|xn
1975|Donna Summer|Love to Love You Baby|xe
1977|Eric Clapton|Cocaine|xr
1980|AC/DC|You Shook Me All Night Long|xnr
1982|Marvin Gaye|Sexual Healing|x
1983|Frankie Goes to Hollywood|Relax|xne
1987|George Michael|I Want Your Sex|x
1987|Salt-N-Pepa|Push It|xnh
1989|2 Live Crew|Me So Horny|xh
1990|Salt-N-Pepa|Let's Talk About Sex|xnh
1991|Color Me Badd|I Wanna Sex You Up|x
1994|Nine Inch Nails|Closer|xr
1995|Tic Tac Toe|Ich find' dich scheiße|dxnhl
1996|Tic Tac Toe|Leck mich am A, B, Zeh|dxh
1996|Ginuwine|Pony|x
1997|The Prodigy|Smack My Bitch Up|xe
1997|Rammstein|Bück dich|dxr
2000|Afroman|Because I Got High|xhl
2000|Peaches|Fuck the Pain Away|xe
2000|Bloodhound Gang|The Ballad of Chasey Lain|xrl
2000|Ludacris|What's Your Fantasy|xh
2001|Britney Spears|I'm a Slave 4 U|xn
2002|Khia|My Neck, My Back (Lick It)|xh
2002|Christina Aguilera|Dirrty|xn
2002|Nelly|Hot in Herre|xnh
2002|Benny Benassi|Satisfaction|xne
2002|Lil Jon & The East Side Boyz|Get Low|xh
2003|Eamon|F**k It (I Don't Want You Back)|x
2004|Rammstein|Mein Teil|dxr
2005|50 Cent|Candy Shop|xh
2005|Rammstein|Te quiero puta!|xr
2006|Akon|Smack That|xh
2008|The Lonely Island|Jizz in My Pants|xl
2009|Rammstein|Pussy|dxr
2009|Britney Spears|3|x
2010|Cee Lo Green|F**k You|xl
2010|Rihanna|S&M|x
2010|Enrique Iglesias|Tonight (I'm F**kin' You)|x
2012|Flo Rida|Whistle|xh
2013|Jason Derulo|Talk Dirty|x
2014|Jason Derulo|Wiggle|x
2014|Nicki Minaj|Anaconda|xh
2015|The Weeknd|The Hills|x
2017|SXTN|Von Party zu Party|dxh
2017|SXTN|Ftzn im Club|dxh
2017|Katja Krasavice|Doggy|dx
2020|Cardi B|WAP|xh
2020|Shirin David|Ich darf das|dxh
2021|Lil Nas X|MONTERO (Call Me By Your Name)|xh
2022|Sam Smith & Kim Petras|Unholy|xn
2022|Nicki Minaj|Super Freaky Girl|xh`.split("\n").map(function(l){var p=l.split("|");return{y:Number(p[0]),a:p[1],t:p[2],f:p[3]||""}});
