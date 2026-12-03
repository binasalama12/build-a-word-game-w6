// words.js — Chainletter Forge dictionary, curated for this entry.
// Every puzzle word must live here; a forged step is legal only when the
// result is in this list. Two sets: common 4-letter words, then 5-letter.
const FOUR_A = `
able acid aged also area army atom aunt auto away baby back bake bald ball band bank bare bark barn base bath
bear beat beef beer bell belt bend bent best bird bite blew blow blue boat body boil bold bolt bond bone book
boot bore born boss both bowl bulk bull burn bush busy cafe cage cake calm came camp cane cape card care cart
case cash cast cave cell cent chap chat chef chin chip city clad clam clan clap clay club clue coal coat code
coil coin cold colt comb come cone cook cool cope copy cord core corn cost cozy crab crew crib crop crow cube
curb cure curl cute dale dame damp dare dark dart dash data date dawn days dead deaf deal dean dear debt deck
deed deem deep deer desk dial dice died diet dime dine dirt dish disk dive dock does doll dome done doom door
dose dots dove down drag draw drew drip drop drum dual duck duct dude dues dull dump dune dust duty each earn
ears ease east easy eats echo edge edit else emit ends epic eras even ever evil exam exit eyes face fact fade
fail fair fake fall fame fans fare farm fast fate fear feat feed feel feet fell felt fern file fill film find
fine fire firm fish fist fits five flag flat flaw flea fled flee flex flip flow foam foil fold folk fond food
fool foot ford fore fork form fort foul four free frog from fuel full fund   fury fuse fuss gain gala
game gaps gasp gate gave gaze gear gems germ gift gild girl give glad glam glow glue goal goat goes gold golf
gone good gore gown grab gram gray grid grim grin grit grow        hail hair half
hall halo halt hand hang hard harm harp harsh hats have hawk haze head heal heap hear heat heel held hell helm
help herb herd here hero hide high hike hill hint hips hire hiss hits hive hold hole holy home hone hood hook
hope horn hose host hour howl huge hull hunt hurt hush hut icon idea idle  inch info ink inn iron isle item
  jail  jeans    jobs join joke  jump   just keen keep kept keys kick kids
kill kind king kiss kite knee knew knit knot know labs lace lack lady laid lake lamb lamp land lane laps lard
lark lash last late lava lawn laws lazy lead leaf leak lean leap learn lease least leave ledge left legs lend
lens lent less liar lick lids lies life lift like limb lime line link lion lips list live load loaf loan lock
loft logs lone long look loom loop loot lord lore lose loss lost lots loud love luck lump lung lure lush lust
mace made maid mail main make male mall malt mane many maps mare mark mash mask mass mast mate math mats
maze meal mean meat meek meet melt memo mend menu mere mesh mess mice mild mile milk mill mind mine mint mist
mix moan mock mode mold mole monk mono mood moon moor more moss most moth move much mule muse mush music must
mute  nail name nape navy near neat neck need nest nets news next nice nick nine node nods none noon norm
nose note noun numb nurse nuts oaks oath oats obey odds oil old omen once ones only onto open oral oven over
owed owes pace pack pact page paid pail pain pair pale palm pane paper pare park part pass past
path pats pave pawn peak pear peas peck peel peer pens pest pets pick pies pigs pile pill pine pink pins
pint pipe pits pity plan play plea plod plot plow plug plum plus poem poet pole poll pond pool poor pope pore
pork port pose post pots pour pout pray prey price pride prime print prior prize probe prod prom prone proof
prop prose proud prove prow pub pull pulp pulse pump pure push puts   
      race rack radar radio raid rail rain raise rake ramp ranch rank
rant rare rash rasp rate rats rave rays read real reap rear reed reef reel rein rent rest ribs rice rich ride
rigs rim rind ring riot ripe rise risk road roam roar robe rock rode role roll roof rook room root rope rose
rosy rough round route rove rows ruby rude rue rug ruin rule rump run rung rush rust sack sad safe
saga sage said sail sake sale salt same sand sane sang sank sap sash sauce save saw say scale scan scar scare
scene scent scope score scout scrap scrub sea seal seam seat sect seed seek seem seen seep seer self sell send
sense sent serve set seven sew shack shade shaft shall shame shape share shark sharp shave shear shed sheep
sheet shelf shell shift shin ship shoe shop shore short shot show shut shy sick side sigh sight sign silk sill
silly silo silt silver simple since sing sink sip sir site sits size skew ski skid skin skip slab slam slant
slap slash slate slave sled sleek sleep sleet slice slick slide slim sling slip slit slog slot slow slug slum
slur smack small smart smash smear smell smile smirk smith smock smog smoke smooth smudge smug snack snag snail
snake snap snare sneak sneer sneeze sniff snip snipe snore snort snot snout snow snug soak soap soar sob sock
soda sofa soft soggy soil sold sole solid solo solve some son song soon soot sore sort soul soup sour sow sown
space spade span spare spark spawn speak spear spec speed spell spend spent spice spill spin spine spirit spit
spite splash split spoil spoke spook spool spoon sport spot spout sprawl spray spread spring sprint sprout spry
squad stab stack staff stage stain stair stake stale stalk stall stamp stand star
stare stark start state stay steak steal steam steel steep steer stem step stern stew stick stiff still sting
stink stir stock stole stone stood stool stoop stop store storm story stout stove strain strand strap straw
stray streak stream street stress stretch strict stride strike string strip strive stroke stroll strong struck
strum strut stub stuck stud study stuff stump stun stunt style sue sugar suit sum sun sung sunk
super supper sure surf surge survey sustain swam swamp swan swap swarm sway swear sweat sweep
sweet swell swept swift swim swine swing swipe swirl switch swoop sword swore sworn swum swung system
`;
const FOUR_B = `
tabs tack tact tail take tale talk tall tame tank tape tare task tart taste taunt taut taxi teach teak team tear
teas tech teem teen tell tempt tend tense tent term test text than thank thaw their theme then theory there they
thick thief thigh thin thing think third this thorn those though thought thread threat three threw thrive throat
throne through throw thrust thumb thump thus tick tide tidy tie tier ties tiger tight tile till tilt time tint
tiny tip tire title toad toast today toe toil token told toll tomb tome tone tong tool tooth top torch tore torn
torrent toss total touch tough tour tow towel tower town toy trace track trade trail train trait tramp trap trash
travel tray tread treat tree trek trench trend trial tribe trick tried tries trim trio trip trod troll troop trot
trouble trout trove truce truck true truly trunk trust truth try tub tube tuck tuft tug tumble tune turf turn
turtle tusk tutor tweak tweed tweet twice twig twin twine twirl twist two type ugly ulcer ultra uncle under undo
undue unfair unfit unfold union unique unit unite unjust unless unlike unlock unpaid unread unreal unroll unsafe
unseal unsold until unwind unwrap unzip upon upper upset urban urge usage use used useful user usual utensil
utter vacant vague vain valid valley value valve van vanish vapor varied vary vase vast vault veal vector veil
vein velvet vendor vent venture venue verb verse version very vessel vest veto vial vibe vice video view vigil
vigor villa vine vintage vinyl viola violin virtual virus visa vision visit visual vital vivid vocal vogue voice
void volcano volume vote vowel voyage wade wafer wage wagon waist wait wake walk wall walnut wand want war ward
warm warn warp wart wary wash wasp waste watch water wave wax way weak wealth wear weave web wedge weed week weep
weigh weird weld well went were west wet whale what wheat wheel when where which while whim whine whip whirl
whisk whisper white who whole whom whose why wide widow width wife wild will wilt wily win wind wine wing wink
winter wipe wire wisdom wise wish wisp with witty wives woke wolf woman women wonder wood wool word wore work
world worm worn worry worse worship worst worth would wound woven wrap wrath wreck wrest wring wrist write wrong
wrote yacht yard yarn yawn year yeast yell yellow yelp yen yes yet yield yoga yoke yolk you young your youth
zeal zero zinc zone zoom
`;
export const WORDS4 = [...new Set((FOUR_A + FOUR_B).split(/\s+/).filter((w) => w.length === 4))];
export const WORD_SET4 = new Set(WORDS4);
export function letterValue(ch) { return ch.charCodeAt(0) - 64; }
