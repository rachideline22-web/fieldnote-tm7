/* Fieldnote: original animal-food meal plans with separate plant-fruit alternatives. */
(() => {
  const food={
    beefSteak:{name:'Beef steak',category:'meat',per100:[217,26,12,0]},beefMince:{name:'Beef mince',category:'meat',per100:[254,17,20,0]},beefRoast:{name:'Beef roast',category:'meat',per100:[190,28,8,0]},beefLiver:{name:'Beef liver',category:'meat',per100:[135,20,3.6,3.9]},tallow:{name:'Beef tallow',category:'meat',per100:[902,0,100,0]},lambTallow:{name:'Lamb tallow',category:'meat',per100:[902,0,100,0]},
    lambChop:{name:'Lamb chops',category:'meat',per100:[294,25,21,0]},lambMince:{name:'Lamb mince',category:'meat',per100:[282,17,23,0]},lambLeg:{name:'Lamb leg steak',category:'meat',per100:[206,25,11,0]},
    chickenThigh:{name:'Chicken thighs',category:'poultry',per100:[209,26,11,0]},chickenBreast:{name:'Chicken breast',category:'poultry',per100:[165,31,3.6,0]},turkeyBreast:{name:'Turkey breast',category:'poultry',per100:[135,30,1,0]},turkeyMince:{name:'Turkey mince',category:'poultry',per100:[160,22,8,0]},chickenFat:{name:'Chicken schmaltz',category:'poultry',per100:[900,0,100,0]},turkeyFat:{name:'Turkey fat',category:'poultry',per100:[900,0,100,0]},
    salmon:{name:'Salmon fillet',category:'fish',per100:[208,20,13,0]},cod:{name:'Cod fillet',category:'fish',per100:[82,18,0.7,0]},sardines:{name:'Sardines, drained',category:'fish',per100:[208,25,11,0]},prawns:{name:'Prawns, peeled',category:'fish',per100:[99,24,0.3,0.2]},mussels:{name:'Mussel meat',category:'fish',per100:[172,24,4.5,7.4]},
    eggs:{name:'Eggs',category:'eggs',per100:[143,12.6,9.5,0.7]},eggYolk:{name:'Egg yolk',category:'eggs',per100:[322,15.9,26.5,3.6]},butter:{name:'Butter',category:'dairy',per100:[717,0.9,81,0.1]},ghee:{name:'Ghee',category:'dairy',per100:[876,0,99.5,0]},cream:{name:'Heavy cream',category:'dairy',per100:[340,2,36,3]},creamCheese:{name:'Cream cheese',category:'dairy',per100:[342,6,34,4]},cheddar:{name:'Cheddar',category:'dairy',per100:[403,25,33,1.3]},parmesan:{name:'Parmesan',category:'dairy',per100:[431,38,29,4]},mascarpone:{name:'Mascarpone',category:'dairy',per100:[429,4.8,43,4]},blueCheese:{name:'Blue cheese',category:'dairy',per100:[353,21,29,2]},salt:{name:'Sea salt',category:'other',per100:[0,0,0,0]},water:{name:'Water for cooking',category:'other',per100:[0,0,0,0]},
    banana:{name:'Banana',category:'fruit',per100:[89,1.1,0.3,22.8]},apple:{name:'Apple',category:'fruit',per100:[52,0.3,0.2,13.8]},orange:{name:'Orange',category:'fruit',per100:[47,0.9,0.1,11.8]},mango:{name:'Mango',category:'fruit',per100:[60,0.8,0.4,15]},pear:{name:'Pear',category:'fruit',per100:[57,0.4,0.1,15.2]},dates:{name:'Dates',category:'fruit',per100:[282,2.5,0.4,75]},strawberry:{name:'Strawberries',category:'fruit',per100:[32,0.7,0.3,7.7]}
  };
  const cookidoo={
    beefRagu:['Beef ragu','https://cookidoo.co.uk/recipes/recipe/en-GB/r150493'],brownedBeef:['Browned beef cubes (medium)','https://cookidoo.co.uk/recipes/recipe/en-GB/r540880'],chickenCreamy:['Chicken with creamy vegetable sauce','https://cookidoo.co.uk/recipes/recipe/en-GB/r67225'],turkeyRoulade:['Mediterranean Turkey Roulades','https://cookidoo.co.uk/recipes/recipe/en-GB/r86017'],lambStew:['Lamb stew','https://cookidoo.co.uk/recipes/recipe/en-GB/r131534'],salmonSteamed:['Simple steamed salmon','https://cookidoo.co.uk/recipes/recipe/en-GB/r150503'],codCream:['Creamed Cod','https://cookidoo.co.uk/recipes/recipe/en-GB/r147912'],prawnSaffron:['Prawns with Tomato, Saffron and Anchovy Sauce','https://cookidoo.co.uk/recipes/recipe/en-GB/r248394'],seafoodSoup:['Seafood Soup','https://cookidoo.co.uk/recipes/recipe/en-GB/r927126'],eggCustard:['Egg Custard','https://cookidoo.co.uk/recipes/recipe/en-GB/r84752'],compatibility:['Thermomix compatibility guidance','https://cookidoo.co.uk/foundation/en-GB/thermomix-compatibility']
  };
  const sourceAlias={stroganoff:'brownedBeef',bourguignon:'beefRagu',roastBeef:'beefRagu',beefTacos:'brownedBeef',pulledBeef:'beefRagu',meatballs:'beefRagu',chickenMushroom:'chickenCreamy',honeyChicken:'chickenCreamy',shreddedChicken:'chickenCreamy',turkeyMint:'turkeyRoulade',turkeyBurgers:'turkeyRoulade',turkeyTonnato:'turkeyRoulade',lambPinkPepper:'lambStew',lambRosemary:'lambStew',lambShoulder:'lambStew',lambKofta:'lambStew',lambKorma:'lambStew',lambTwoWays:'lambStew',salmonGinger:'salmonSteamed',salmonSousVide:'salmonSteamed',fishSoup:'codCream',medFish:'codCream',codStew:'codCream',prawnArrabbiata:'prawnSaffron',seafoodKorma:'seafoodSoup'};
  const method={
    sear:'Pat dry and salt. Sear in a hot pan until browned and cooked to your preference; rest before serving. The listed animal fat may be warmed in the TM7 bowl at 60°C / speed 1 for 2 minutes and spooned over.',
    varoma:'Add 500 g water to the TM7 bowl. Arrange protein in a single layer on the Varoma tray, leaving steam gaps. Steam at Varoma / speed 1 until safely cooked through (use a food thermometer for poultry); rest briefly. If fat is listed, melt it in the bowl at 60°C / speed 1 for 2 minutes.',
    mince:'Add protein and salt to a pan; brown over medium heat, breaking it into small pieces until safely cooked through. If fat is listed, warm it in the TM7 bowl at 60°C / speed 1 for 2 minutes and pour over.',
    custard:'Whisk egg and cream with a pinch of salt in a small heatproof ramekin. Cover loosely with foil. Add 500 g water to the TM7 bowl and steam the ramekin in Varoma at Varoma / speed 1 for 18–22 minutes, until just set. Cool promptly and refrigerate.',
    egg:'Cook any meat or seafood portion separately until safely cooked. Whisk eggs with salt and cook gently in a clean non-stick pan, stirring until softly set. For larger egg batches, use the TM7 butterfly at 80°C / speed 3; this single serving is easier in a pan.',
    roast:'Salt the meat. Sear briefly in a hot pan, then finish in a covered oven-safe dish to your preferred doneness. If fat is listed, melt it in the TM7 bowl at 60°C / speed 1 for 2 minutes; rest before slicing.',
    cream:'Pan-cook the salted protein until safely cooked. This is an animal-fat adaptation, not a cream-sauce recipe; melt the listed fat in the TM7 bowl at 60°C / speed 1 for 2 minutes and spoon over.',
    seafood:'Cook prawns in a wide pan until opaque. If using shell-on mussels, steam until shells open and discard any that remain closed; if using mussel meat, follow its package cooking instructions. Melt the listed butter in the TM7 bowl at 60°C / speed 1 for 2 minutes, combine and serve immediately.',
    liver:'Slice liver thinly. Sear quickly in butter in a hot pan, turning once; cook through while avoiding dryness. Use the TM7 to melt any listed butter at 60°C / speed 1 for 2 minutes.',
    patty:'Mix mince with egg and salt by hand; shape into a patty or small meatballs. Pan-cook until browned and safely cooked through. If fat is listed, melt it in the TM7 bowl at 60°C / speed 1 for 2 minutes and spoon over.'
  };
  const strictDesserts=[
    {key:'custard',title:'Egg custard',ingredients:[['eggs',1,'egg'],['cream',45,'ml']],method:'custard'},
    {key:'creamCloud',title:'Chilled cream-cheese cloud',ingredients:[['creamCheese',35,'g'],['cream',25,'ml']],method:'Chill the bowl and ingredients. Add to the TM7 with butterfly; mix on speed 3 in short bursts until softly whipped. Stop and check often. Serve chilled.'},
    {key:'butterYolk',title:'Warm yolk-and-butter custard',ingredients:[['eggYolk',1,'yolk'],['butter',12,'g'],['cream',20,'ml']],method:'Whisk yolk and cream in a heatproof cup, then stir in melted butter. Cover the cup and steam in the Varoma over 500 g water at Varoma / speed 1 for 12–15 minutes until set. Cool promptly and refrigerate.'},
    {key:'mascarpone',title:'Mascarpone spoon dessert',ingredients:[['mascarpone',45,'g'],['cream',15,'ml']],method:'Put chilled mascarpone and cream in the TM7 bowl with butterfly. Mix speed 3 in short bursts until smooth; stop before it turns grainy. Serve chilled.'}
  ];
  const fruitDesserts=[
    {key:'banana',title:'Banana slices',ingredients:[['banana',100,'g']],method:'Peel and slice; serve fresh. For a cold puree, chop in the TM7 5 seconds / speed 5 and serve straight away.'},
    {key:'apple',title:'Soft cinnamon-free apple',ingredients:[['apple',130,'g']],method:'Core and dice. Steam in the Varoma over 500 g water for 8–10 minutes / Varoma / speed 1, or serve fresh.'},
    {key:'orange',title:'Fresh orange segments',ingredients:[['orange',150,'g']],method:'Peel, remove pith and serve in segments. No added sugar.'},
    {key:'mango',title:'Chilled mango cubes',ingredients:[['mango',120,'g']],method:'Peel, remove the stone and dice. Chill briefly and serve.'},
    {key:'pear',title:'Steamed pear',ingredients:[['pear',130,'g']],method:'Core and dice. Steam in Varoma over 500 g water for 8–10 minutes / Varoma / speed 1. Serve warm or chilled.'},
    {key:'dates',title:'Two soft dates',ingredients:[['dates',35,'g']],method:'Remove pits, halve and serve. Dates are fruit and are non-carnivore.'},
    {key:'strawberry',title:'Strawberry halves',ingredients:[['strawberry',120,'g']],method:'Wash, dry and halve. Serve fresh; no syrup or added sugar.'}
  ];
  const plan=[
    [['Sirloin with beef tallow','beefSteak',250,'sear','beefRagu'],['Chicken thigh with chicken fat','chickenThigh',260,'sear','chickenCreamy']],
    [['Lamb chops with lamb tallow','lambChop',250,'sear','lambPinkPepper'],['Turkey breast with butter and egg','turkeyBreast',240,'egg','turkeyMint']],
    [['Prawns with butter','prawns',240,'seafood','prawnSaffron'],['Steamed salmon with butter','salmon',240,'varoma','salmonSteamed']],
    [['Beef mince and egg patties','beefMince',240,'patty','meatballs'],['Cod with butter','cod',260,'cream','codCream']],
    [['Chicken thighs with chicken fat','chickenThigh',260,'sear','chickenMushroom'],['Lamb mince patties','lambMince',240,'patty','lambKofta']],
    [['Turkey breast with turkey fat','turkeyBreast',250,'cream','turkeyRoulade'],['Mussels with butter','mussels',220,'seafood','seafoodSoup']],
    [['Beef steak with beef tallow','beefSteak',250,'sear','stroganoff'],['Chicken breast with chicken fat','chickenBreast',250,'sear','chickenMushroom']],
    [['Cod with butter','cod',260,'varoma','fishSoup'],['Lamb chops with butter','lambChop',250,'sear','lambRosemary']],
    [['Chicken breast with chicken fat','chickenBreast',250,'sear','chickenCreamy'],['Prawns with butter','prawns',240,'seafood','prawnSaffron']],
    [['Salmon with butter','salmon',240,'varoma','salmonGinger'],['Beef mince and egg patties','beefMince',240,'patty','beefRagu']],
    [['Turkey mince patties','turkeyMince',250,'patty','turkeyBurgers'],['Cod with butter','cod',260,'varoma','medFish']],
    [['Lamb leg steak with lamb tallow','lambLeg',250,'sear','lambTwoWays'],['Chicken thighs with chicken fat','chickenThigh',260,'cream','honeyChicken']],
    [['Sardines and soft egg','sardines',180,'egg','fishSoup'],['Roast beef with beef tallow','beefRoast',260,'roast','roastBeef']],
    [['Beef and egg plate','beefSteak',180,'egg','brownedBeef'],['Chicken thigh with chicken fat','chickenThigh',250,'sear','chickenCreamy']],
    [['Turkey breast with butter','turkeyBreast',250,'sear','turkeyRoulade'],['Prawns with butter','prawns',240,'seafood','seafoodKorma']],
    [['Beef roast with beef tallow','beefRoast',260,'roast','pulledBeef'],['Lamb chops with lamb tallow','lambChop',250,'cream','lambShoulder']],
    [['Chicken breast with chicken fat','chickenBreast',250,'sear','shreddedChicken'],['Salmon with butter','salmon',230,'cream','salmonSousVide']],
    [['Cod with butter','cod',250,'varoma','codStew'],['Turkey mince and egg','turkeyMince',250,'patty','turkeyTonnato']],
    [['Lamb chops with lamb tallow','lambChop',250,'sear','lambKorma'],['Chicken thighs with chicken fat','chickenThigh',260,'cream','chickenMushroom']],
    [['Beef steak with beef tallow','beefSteak',250,'sear','beefTacos'],['Mussels with butter','mussels',220,'seafood','seafoodSoup']]
  ];
  const recipes=[];
  plan.forEach((pair,index)=>pair.forEach((row,slotIndex)=>{
    const [title,key,amount,methodKey,sourceKey]=row;
    const ingredients=[{key,...food[key],amount,unit:key==='eggs'?'egg':'g'}];
    if(methodKey==='patty')ingredients.push({key:'eggs',...food.eggs,amount:1,unit:'egg'});
    if(methodKey==='egg'&&key!=='eggs')ingredients.push({key:'eggs',...food.eggs,amount:1,unit:'egg'});
    const fatKey=title.toLowerCase().includes('lamb tallow')?'lambTallow':title.toLowerCase().includes('with butter')?'butter':key.startsWith('lamb')?'lambTallow':key.startsWith('beef')?'tallow':(key==='chickenThigh'||key==='chickenBreast')?'chickenFat':key.startsWith('turkey')?'turkeyFat':'butter';
    if(['sear','varoma','roast','cream','seafood'].includes(methodKey))ingredients.push({key:fatKey,...food[fatKey],amount:methodKey==='seafood'?10:12,unit:'g'});
    if(methodKey==='egg')ingredients.push({key:'butter',...food.butter,amount:5,unit:'g'});
    ingredients.push({key:'salt',...food.salt,amount:1,unit:'g'});
    const id=`d${index+1}${slotIndex?'d':'l'}`;
    const source=cookidoo[sourceKey]||cookidoo[sourceAlias[sourceKey]];
    recipes.push({id,day:index+1,slot:slotIndex?'Dinner':'Lunch',title,minutes:methodKey==='roast'?55:methodKey==='varoma'?30:28,servings:1,category:'strict',ingredients,method:method[methodKey],dessertStrict:strictDesserts[(index*2+slotIndex)%strictDesserts.length],dessertFruit:fruitDesserts[(index*2+slotIndex)%fruitDesserts.length],source,sourceTitle:source[0]});
  }));
  window.FIELDNOTE_RECIPES={food,recipes,cookidoo,strictDesserts,fruitDesserts};
})();
