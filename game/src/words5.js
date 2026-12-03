// words5.js — the 5-letter half of the Chainletter Forge dictionary:
// common everyday words plus the forest-and-animal vocabulary the
// late-round puzzles are built from.
const FIVE = `
about above acorn actor acute admit adopt adult after again agent agree ahead alarm
album alert algae alien align alike alive allow alone along aloud alpha alter amber
amend amuse angel angle angry ankle apart apple apply apron arena argue arise armor
arrow ashen asset atlas audio audit avoid awake award aware awful bacon badge bagel
basic basin beach beard beast beech begin below bench berry bible birch birth bison
black blade blame blank blast blaze bleed blend bless blind blink bliss block blood
bloom board boast boost bound brain brake brand brass brave bread break breed bribe
brick bride brief bring brisk broad broke brood brook broom brown brush build bunch
burst buyer cabin cable cache camel canal candy canoe carry carve catch cause cedar
chain chair chalk chant chaos charm chart chase cheap check cheek cheer chest chick
chief child chill chime choir chord chunk churn cider cigar civil claim clamp class
clean clear clerk click cliff climb cloak clock clone close cloth cloud coach coast
cobra cocoa color comic coral couch cough could count court cover crack craft cramp
crane crank crash crate crave crawl crazy cream creek creep crime crisp cross crowd
crown crude cruel crumb crush curse curve cycle daily dairy daisy dance death decay
delay dense depth deter devil diary dirty ditch dizzy dodge donor doubt dozen draft
drain drama drape dread dream dress drift drill drink drive drone drool droop drove
drown drunk dutch dwarf dwell eager eagle early earth ebony eerie eight elbow elder
elect elite email ember empty enact enemy enjoy enter entry equal equip erase erect
error erupt essay event every exact exile exist extra fable faint faith false fancy
fault favor fence feral ferns fetch fever fiber field fiery fifth fight final finch
first flame flank flare flash fleet flesh flick fling flirt float flock flood floor
flour fluid flush flute focus force forge forum found frame fresh front frost froth
frown fruit fully fungi funny gauge gecko genre ghost giant glare glass glaze gleam
glean glide glint gloat globe gloom glory gloss glove goose gorge grace grade grain
grand grant grape graph grasp grass grave graze great greed green greet grief grill
grind groan groom gross group grove growl grunt guard guess guest guide guild guilt
habit halve happy harsh haste hatch havoc heart heavy hello heron hinge hitch hoard
hobby honey honor horse hotel hound house hover human humor hunch hurry hyena ideal
image impel imply index infer inlet inner input issue ivory jeans jelly jewel joint
jolly judge juice kneel knife knock known koala label labor ladle lapse large laser
laugh lemur llama maple moose mouse okapi otter panda pines plant raven river robin
sable sheep sheer skunk snake tapir tiger trail trees viper woods zebra
`;
export const WORDS5 = [...new Set(FIVE.split(/\s+/).filter((w) => w.length === 5))];
