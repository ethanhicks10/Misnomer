// Misnomer question bank.
// MAIN rows: word | category | classification difficulty (0-3) | bonus difficulty (0-3) | question | correct | distractor | distractor | distractor | fact
// ALT rows (extra bonus questions for a word): word | bonus difficulty | question | correct | distractor | distractor | distractor
// Categories: 0 Medication, 1 Fungus, 2 Anatomy, 3 Parasite, 4 Virus, 5 Bacterium, 6 Dinosaur, 7 Spell, 8 Pokemon, 9 Mythology
// IMPORTANT: ids are row positions. Rows 0-159 are the original V1 bank (same order). Only append new rows at the end.
// Changing row order, the selection algorithm or the seed strings changes every Daily and Duel deck; bump BANK_VERSION if you must.
const BANK_VERSION = 2;
const MAIN = `
Metformin|0|0|1|What process in the liver does it primarily reduce?|Gluconeogenesis|Glycogen storage|Ketone utilization|Cholesterol absorption|Metformin lowers hepatic glucose production and improves insulin sensitivity.
Ibuprofen|0|0|0|Which enzyme family does it inhibit?|Cyclooxygenases|Phosphodiesterases|Acetylcholinesterase|Monoamine oxidase|Ibuprofen is an NSAID that inhibits COX enzymes, reducing prostaglandin synthesis.
Amoxicillin|0|0|1|Which bacterial process does it disrupt?|Cell wall cross-linking|DNA gyrase activity|Folate synthesis|30S ribosomal function|Amoxicillin is a beta-lactam that binds penicillin-binding proteins and impairs cell wall synthesis.
Lisinopril|0|0|1|What enzyme does it inhibit?|Angiotensin-converting enzyme|Renin|Aldosterone synthase|Neprilysin|ACE inhibition reduces angiotensin II formation and increases bradykinin.
Ondansetron|0|1|1|Which receptor does it antagonize?|5-HT3|D2|M3|H1|Ondansetron blocks serotonin 5-HT3 receptors to reduce nausea and vomiting.
Allopurinol|0|1|1|What enzyme is inhibited by allopurinol and its active metabolite?|Xanthine oxidase|HMG-CoA reductase|Aromatase|Dihydrofolate reductase|Allopurinol reduces uric acid production by inhibiting xanthine oxidase.
Clopidogrel|0|1|2|Which platelet receptor does its active metabolite inhibit?|P2Y12|GP IIb/IIIa|PAR-1|Thromboxane receptor|Clopidogrel inhibits ADP-mediated platelet activation via P2Y12.
Diltiazem|0|1|1|What class of medication is it?|Calcium channel blocker|Beta blocker|ACE inhibitor|Angiotensin receptor blocker|Diltiazem is a nondihydropyridine calcium channel blocker that slows AV nodal conduction.
Ezetimibe|0|2|3|Which intestinal transporter does it inhibit?|NPC1L1|SGLT1|GLUT2|PEPT1|Ezetimibe inhibits NPC1L1-mediated cholesterol absorption in the intestine.
Tacrolimus|0|2|3|Which signaling enzyme is inhibited by the tacrolimus-FKBP complex?|Calcineurin|mTOR|JAK2|Tyrosine hydroxylase|Tacrolimus binds FKBP12 to inhibit calcineurin, reducing T-cell activation.
Azathioprine|0|2|1|Which nucleotide pathway does it interfere with?|Purine synthesis|Pyrimidine salvage|DNA methylation|Heme synthesis|Azathioprine is a prodrug of 6-mercaptopurine that disrupts purine metabolism.
Terlipressin|0|2|2|It is an analogue of which hormone?|Vasopressin|Aldosterone|Oxytocin|Glucagon|Terlipressin is a vasopressin analogue with vasoconstrictor activity.
Plerixafor|0|3|3|Which receptor is antagonized to mobilize hematopoietic stem cells?|CXCR4|CCR5|CD20|IL-6 receptor|Plerixafor disrupts CXCR4-mediated stem-cell retention in bone marrow.
Eptifibatide|0|3|3|Which platelet receptor does it inhibit?|Glycoprotein IIb/IIIa|P2Y12|PAR-1|Glycoprotein Ib|Eptifibatide blocks fibrinogen binding to GP IIb/IIIa and inhibits platelet aggregation.
Riociguat|0|3|3|What molecular target does it stimulate?|Soluble guanylate cyclase|Adenylate cyclase|Phosphodiesterase 5|Endothelin receptor|Riociguat stimulates soluble guanylate cyclase, increasing cGMP signaling.
Anakinra|0|3|3|Which cytokine receptor does it block?|IL-1 receptor|IL-6 receptor|TNF receptor|IL-17 receptor|Anakinra is a recombinant IL-1 receptor antagonist.
Candida|1|0|1|Which quick lab test presumptively identifies Candida albicans?|Germ tube formation in serum|India ink capsule stain|Spherules on KOH prep|Rapid urease test|Candida albicans forms germ tubes within a few hours in serum at 37°C; it is a common cause of thrush and vaginitis.
Penicillium|1|0|0|Which historical drug was first identified from this genus?|Penicillin|Aspirin|Heparin|Morphine|Penicillin was discovered from a Penicillium mold.
Aspergillus|1|0|1|What branching pattern is classic on histology?|Acute-angle septate hyphae|Wide-angle nonseptate hyphae|Budding yeast only|Intracellular amastigotes|Aspergillus typically shows septate hyphae branching at acute angles.
Pneumocystis jirovecii|1|0|2|Which organ is primarily involved in its characteristic opportunistic infection?|Lungs|Kidneys|Liver|Bladder|Pneumocystis jirovecii causes opportunistic pneumonia, especially with impaired cellular immunity.
Histoplasma|1|1|1|Which environmental exposure is classically associated with it?|Bird or bat droppings|Saltwater fish|Undercooked beef|Freshwater snails|Histoplasma is associated with soil enriched by bird or bat droppings.
Cryptococcus|1|1|1|Which structure is especially characteristic?|Polysaccharide capsule|Acid-fast wall|Spore-filled spherule|Flagellar tuft|Cryptococcus is an encapsulated yeast associated with meningitis.
Coccidioides|1|1|2|What form is found in infected tissue?|Spherules containing endospores|Broad-based budding yeast|Cigar-shaped yeast|Germ tubes|Coccidioides produces spherules filled with endospores in tissue.
Blastomyces|1|1|1|Which yeast morphology is classic?|Broad-based budding|Narrow-based budding in chains|Spherules|Septate hyphae only|Blastomyces is a dimorphic fungus with broad-based budding yeast in tissue.
Rhizopus|1|2|2|Which microscopic feature is characteristic of mucormycosis?|Broad, pauciseptate, irregularly branching hyphae|Narrow septate acute-angle hyphae|Budding encapsulated yeast|Acid-fast rods|Rhizopus is a mucoralean mold associated with broad, irregularly branching hyphae.
Sporothrix|1|2|1|Which exposure is classically associated with infection?|Thorn puncture|Mosquito bite|Contaminated shellfish|Dog tick bite|Sporothrix can be inoculated through plants and spread along lymphatics.
Trichophyton|1|2|1|What tissue does it preferentially colonize?|Keratinized tissue|Hepatocytes|Erythrocytes|Neurons|Trichophyton is a dermatophyte that infects skin, hair or nails.
Microsporum|1|2|2|Which infection is caused by species in this genus?|Tinea capitis|Thrush|Valley fever|Cryptococcal meningitis|Microsporum species cause dermatophytoses including tinea capitis.
Malassezia furfur|1|3|3|Which microscopy pattern is characteristic in tinea versicolor?|Short hyphae and clusters of yeast|Spherules with endospores|Wide irregularly branched hyphae|Broad-based budding yeast|Malassezia is a lipid-dependent yeast associated with tinea versicolor; KOH microscopy can show short hyphae and clusters of yeast.
Talaromyces marneffei|1|3|3|How do its yeast-phase cells characteristically reproduce?|Binary fission|Broad-based budding|Germ tubes|Endospore formation|Talaromyces marneffei is a dimorphic fungus whose yeast cells divide by fission.
Scedosporium|1|3|3|Which environmental event is classically linked to invasive Scedosporium apiospermum infection?|Near-drowning|Tick bite|Undercooked pork|Exposure to bat droppings|Scedosporium species are environmental molds; S. apiospermum can cause severe infection after near-drowning.
Epidermophyton|1|3|3|Which keratinized structure is typically not infected by this genus?|Hair|Skin|Toenails|Fingernails|Epidermophyton floccosum can infect skin and nails but not hair.
Humerus|2|0|1|Which nerve is vulnerable at its surgical neck?|Axillary|Radial|Median|Ulnar|The axillary nerve winds around the surgical neck of the humerus.
Patella|2|0|0|What kind of bone is it?|Sesamoid|Flat|Irregular|Long|The patella is the largest sesamoid bone, located within the quadriceps tendon.
Deltoid|2|0|1|Which nerve innervates it?|Axillary|Musculocutaneous|Suprascapular|Radial|The axillary nerve supplies the deltoid, a major shoulder abductor.
Scapula|2|0|1|Which part articulates with the humeral head?|Glenoid cavity|Acromion|Coracoid process|Medial border|The glenoid cavity forms the shoulder's ball-and-socket joint with the humeral head.
Sartorius|2|1|1|Which nerve innervates it?|Femoral|Obturator|Sciatic|Tibial|Sartorius crosses the hip and knee and is supplied by the femoral nerve.
Masseter|2|1|1|Which cranial nerve division supplies its motor innervation?|CN V3|CN VII|CN IX|CN XII|The masseter elevates the mandible under mandibular trigeminal innervation.
Brachialis|2|1|2|Which movement is its primary action?|Elbow flexion|Wrist extension|Forearm pronation|Shoulder abduction|Brachialis is a powerful elbow flexor regardless of forearm position.
Piriformis|2|1|2|Which nerve usually exits the pelvis inferior to it?|Sciatic|Femoral|Obturator|Ilioinguinal|Piriformis is a deep gluteal muscle and a landmark for the greater sciatic foramen.
Genioglossus|2|2|1|Which cranial nerve innervates it?|Hypoglossal|Vagus|Glossopharyngeal|Facial|Genioglossus protrudes the tongue and receives hypoglossal innervation.
Popliteus|2|2|2|Which joint does it help unlock from full extension?|Knee|Elbow|Hip|Ankle|Popliteus helps initiate knee flexion by reversing the locking rotation of the extended knee.
Infraspinatus|2|2|1|What is its major action at the shoulder?|External rotation|Internal rotation|Adduction only|Flexion only|Infraspinatus is a rotator cuff muscle that externally rotates the humerus.
Semitendinosus|2|2|2|Which group does it belong to?|Hamstrings|Quadriceps|Rotator cuff|Forearm flexors|Semitendinosus is a medial hamstring that flexes the knee and extends the hip.
Anconeus|2|3|0|Which joint is it associated with?|Elbow|Ankle|Hip|Wrist|Anconeus is a small posterior elbow muscle assisting extension and stabilization.
Omohyoid|2|3|3|Which nerve loop supplies this muscle?|Ansa cervicalis|Ansa subclavia|Cervical sympathetic trunk|Lingual nerve|Omohyoid is an infrahyoid neck muscle supplied by the ansa cervicalis.
Obturator internus|2|3|3|Through which opening does its tendon exit the pelvis?|Lesser sciatic foramen|Greater sciatic foramen|Obturator canal|Femoral ring|Obturator internus is a deep hip rotator whose tendon passes through the lesser sciatic foramen.
Stylohyoid|2|3|3|Which cranial nerve supplies it?|Facial|Hypoglossal|Vagus|Trigeminal|Stylohyoid is a suprahyoid muscle supplied by CN VII.
Giardia lamblia|3|0|1|Which symptom is particularly characteristic?|Greasy, foul-smelling stools|Bloody sputum|Hematuria|Petechiae|Giardia causes intestinal malabsorption, bloating and greasy diarrhea.
Plasmodium|3|0|1|Which vector transmits malaria to humans?|Anopheles mosquito|Ixodes tick|Sand fly|Tsetse fly|Malaria is transmitted by infected female Anopheles mosquitoes.
Taenia solium|3|0|2|Ingestion of eggs can cause which complication?|Cysticercosis|Hydatid disease|Schistosomiasis|Visceral larva migrans|Ingestion of T. solium eggs can lead to larval cysts, including neurocysticercosis.
Entamoeba histolytica|3|0|1|Which extraintestinal organ is commonly affected?|Liver|Pancreas|Spleen|Thyroid|Entamoeba histolytica can cause amebic liver abscesses.
Toxoplasma gondii|3|1|1|Which animal is its definitive host?|Cat|Dog|Cow|Pig|Felids are the definitive hosts of Toxoplasma gondii.
Cryptosporidium|3|1|2|Which laboratory stain can identify its oocysts?|Modified acid-fast stain|Gram stain only|India ink|Prussian blue|Cryptosporidium oocysts can be visualized with modified acid-fast staining.
Trichomonas vaginalis|3|1|1|What is its typical motile form?|Flagellated trophozoite|Ciliated cyst|Sporozoite|Microfilaria|Trichomonas vaginalis is a flagellated protozoan with no cyst stage.
Enterobius vermicularis|3|1|1|Which symptom commonly prompts testing?|Nocturnal perianal itching|Jaundice|Hemoptysis|Painful urination|Pinworm eggs are laid in the perianal region, causing nocturnal itching.
Strongyloides|3|2|2|What ability permits long-lasting infection?|Autoinfection|Endospore formation|Antigenic shift|Capsule switching|Strongyloides stercoralis can sustain infection through an autoinfective life cycle.
Echinococcus granulosus|3|2|1|Which lesion is classically associated with infection?|Hydatid cyst|Flask-shaped ulcer|Ringworm patch|Pseudomembrane|Echinococcus granulosus causes hydatid cysts, often in the liver or lungs.
Schistosoma haematobium|3|2|2|Which cancer is associated with chronic infection?|Squamous cell carcinoma of the bladder|Clear cell renal carcinoma|Hepatic angiosarcoma|Papillary thyroid carcinoma|Chronic urinary schistosomiasis increases the risk of bladder squamous cell carcinoma.
Babesia|3|2|2|Which cells does it infect?|Red blood cells|Hepatocytes|Neutrophils|Schwann cells|Babesia infects erythrocytes and can produce Maltese cross tetrads.
Wuchereria bancrofti|3|3|1|What vessels are principally affected?|Lymphatic vessels|Coronary arteries|Portal veins|Bile ducts|Wuchereria bancrofti causes lymphatic filariasis and potentially lymphedema.
Onchocerca volvulus|3|3|3|Which insect transmits it?|Blackfly|Sand fly|Flea|Kissing bug|Onchocerca volvulus is transmitted by Simulium blackflies and can cause river blindness.
Cyclospora cayetanensis|3|3|3|Which property distinguishes newly excreted oocysts from infectious oocysts?|They must sporulate in the environment|They must hatch in a mosquito|They are immediately infectious|They must infect a freshwater snail|Cyclospora oocysts need time to sporulate in the environment before becoming infectious.
Dracunculus medinensis|3|3|3|How is infection traditionally acquired?|Drinking water containing infected copepods|Bite from a tsetse fly|Eating undercooked freshwater fish|Skin penetration by cercariae|Guinea worm infection follows ingestion of infected copepods in drinking water.
Influenza|4|0|1|Which genome type does it have?|Segmented negative-sense RNA|Double-stranded DNA|Positive-sense RNA|Nonsegmented double-stranded RNA|Influenza has a segmented negative-sense RNA genome.
Ebola|4|0|1|What is its genome type?|Negative-sense single-stranded RNA|Double-stranded DNA|Positive-sense RNA|Double-stranded RNA|Ebola is a filovirus with a negative-sense single-stranded RNA genome.
Herpes simplex|4|0|1|Where does HSV establish lifelong latency?|Sensory ganglia|Bone marrow stroma|Hepatocytes|Renal glomeruli|HSV establishes latency in sensory neurons.
Rabies|4|0|1|What classic cytoplasmic inclusion is associated with it?|Negri bodies|Councilman bodies|Mallory bodies|Howell-Jolly bodies|Rabies is associated with Negri bodies in neurons.
Coxsackie|4|1|1|Which syndrome is classically associated with group A?|Hand-foot-and-mouth disease|Infectious mononucleosis|Roseola|Slapped cheek rash|Coxsackie A viruses are common causes of hand-foot-and-mouth disease.
Adeno…|4|1|1|Which genome type does the full-name agent possess?|Double-stranded DNA|Double-stranded RNA|Negative-sense RNA|Single-stranded DNA|Adenovirus is a nonenveloped double-stranded DNA virus.
Epstein-Barr|4|1|2|Which receptor is used to enter B cells?|CD21|CD4|CD8|CD28|Epstein-Barr virus binds CD21 on B cells and is associated with infectious mononucleosis.
Norwalk|4|1|1|Which syndrome is it most associated with?|Acute gastroenteritis|Viral encephalitis|Congenital cataracts|Hepatitis|Norwalk virus, a norovirus, is a common cause of acute gastroenteritis.
Parvo… B19|4|2|2|Which cell population is preferentially infected?|Erythroid precursor cells|Motor neurons|Hepatocytes|CD4 T cells|Parvovirus B19 targets erythroid precursors and can cause transient aplastic crisis.
Zika|4|2|1|Which mosquito genus commonly transmits it?|Aedes|Anopheles|Culex|Simulium|Zika virus is commonly transmitted by Aedes mosquitoes and is associated with congenital abnormalities.
Marburg|4|2|3|Which family does the agent belong to?|Filoviridae|Herpesviridae|Flaviviridae|Adenoviridae|Marburg virus is a filovirus associated with viral hemorrhagic fever.
Dengue|4|2|2|What mosquito genus is the principal vector?|Aedes|Anopheles|Culex|Glossina|Dengue virus is a flavivirus spread primarily by Aedes mosquitoes.
Variola|4|3|1|Which disease did it cause?|Smallpox|Chickenpox|Measles|Rubella|Variola virus caused smallpox, which has been eradicated globally.
Chikungunya|4|3|2|Which symptom is especially characteristic?|Severe joint pain|Painless chancre|Flaccid paralysis|Parotid swelling|Chikungunya virus is a mosquito-borne alphavirus known for prominent arthralgia.
Hantaan|4|3|2|Which animal hosts are chiefly associated with transmission?|Rodents|Dogs|Cats|Cattle|Hantaan virus is a rodent-borne hantavirus associated with hemorrhagic fever with renal syndrome.
Lassa|4|3|3|Which family does this agent belong to?|Arenaviridae|Retroviridae|Poxviridae|Caliciviridae|Lassa virus is an arenavirus associated with hemorrhagic fever and rodent exposure.
Staphylococcus aureus|5|0|1|Which classic test is positive?|Coagulase|Oxidase|Acid-fast stain|Indole|S. aureus is a gram-positive coccus that is classically catalase and coagulase positive.
Escherichia coli|5|0|1|Which Gram stain result is typical?|Gram-negative rod|Gram-positive rod|Gram-positive coccus|Gram-negative coccus|E. coli is a gram-negative facultative anaerobic rod.
Salmonella|5|0|1|Which type of organism is it morphologically?|Gram-negative rod|Gram-positive coccus|Acid-fast rod|Spirochete|Salmonella species are gram-negative enteric rods.
Helicobacter pylori|5|0|1|Which enzyme helps it survive gastric acidity?|Urease|Coagulase|Lecithinase|Hyaluronidase|H. pylori uses urease to generate ammonia from urea.
Neisseria meningitidis|5|1|2|Which sugars does it classically ferment?|Glucose and maltose|Glucose only|Lactose only|Sucrose only|N. meningitidis classically utilizes glucose and maltose.
Klebsiella pneumoniae|5|1|1|What contributes to its mucoid colonies?|Polysaccharide capsule|Endospores|Pili only|Mycolic acids|Klebsiella has a prominent polysaccharide capsule.
Treponema pallidum|5|1|1|What is its characteristic shape?|Spirochete|Diplococcus|Club-shaped rod|Coccobacillus|T. pallidum is the spirochete that causes syphilis.
Pseudomonas aeruginosa|5|1|2|Which pigment contributes to its blue-green coloration?|Pyocyanin|Melanin|Prodigiosin|Carotene|Pseudomonas aeruginosa produces pyocyanin, a blue pigment.
Yersinia pestis|5|2|1|Which vector classically transmits it?|Flea|Tick|Mosquito|Louse|Yersinia pestis causes plague and is commonly associated with flea transmission.
Bacteroides fragilis|5|2|2|Which oxygen relationship describes it?|Obligate anaerobe|Obligate aerobe|Microaerophile|Photosynthetic aerobe|Bacteroides fragilis is an anaerobic gram-negative rod in the normal colonic flora.
Bordetella pertussis|5|2|2|Pertussis toxin alters which G protein?|Gi|Gs|Gq|G12|Pertussis toxin ADP-ribosylates Gi, impairing inhibitory signaling and increasing cAMP.
Listeria monocytogenes|5|2|1|Which motility finding is characteristic?|Tumbling motility|Swarming motility|No motility|Corkscrew gliding|Listeria displays tumbling motility and can spread intracellularly using actin.
Burkholderia cepacia|5|3|3|Which patient population is particularly associated with lung infection?|Cystic fibrosis|Sickle cell trait|Marfan syndrome|Celiac disease|Burkholderia cepacia complex can cause serious respiratory infection in cystic fibrosis.
Moraxella catarrhalis|5|3|1|Which syndrome is commonly associated with it in children?|Otitis media|Viral hepatitis|Tinea pedis|Malaria|Moraxella catarrhalis is a gram-negative diplococcus associated with otitis media and respiratory infections.
Actinomyces israelii|5|3|3|Which feature is classically found in draining lesions?|Sulfur granules|Negri bodies|Koilocytes|Maltese crosses|Actinomyces is a branching gram-positive anaerobe associated with sulfur granules in lesions.
Francisella tularensis|5|3|2|Which animal exposure is classically associated with it?|Rabbit handling|Cat scratches only|Raw oysters|Pigeon droppings|Francisella tularensis causes tularemia and can be acquired from rabbits or arthropods.
Stegosaurus|6|0|0|What was its primary diet?|Plants|Meat|Fish|Insects|Stegosaurus was a herbivore with distinctive back plates.
Triceratops|6|0|1|How many prominent facial horns did it have?|Three|One|Two|Four|Triceratops had two long brow horns and a shorter nasal horn.
Velociraptor|6|0|1|Which feature did it have in life?|Feathers|A turtle-like shell|A tail club|A long sauropod neck|Fossil evidence indicates Velociraptor was feathered.
Tyrannosaurus rex|6|0|1|How many functional fingers did each forelimb have?|Two|Three|Four|Five|T. rex had two functional fingers on each forelimb.
Iguanodon|6|1|1|Which body part featured a distinctive spike?|Thumb|Nose|Tail|Shoulder|Iguanodon had a prominent thumb spike and was primarily herbivorous.
Oviraptor|6|1|2|What did fossil specimens famously reveal about nesting behavior?|Brooding on eggs|Laying live young|Building underwater nests|No nesting behavior|Oviraptor-related fossils preserve adults in brooding positions over nests.
Diplodocus|6|1|0|What was its main food source?|Plants|Fish|Small mammals|Shellfish|Diplodocus was a long-necked herbivorous sauropod.
Ankylosaurus|6|1|1|Which feature is particularly characteristic?|A bony tail club|A sail on the back|Three facial horns|A long slender neck|Ankylosaurus had body armor and a massive tail club.
Baryonyx|6|2|1|What dietary evidence has been found in its fossils?|Fish remains|Only leaves|Only seeds|Only mammals|Baryonyx was a spinosaurid with fossil evidence of fish consumption.
Microraptor|6|2|2|Which feature makes it especially unusual?|Long feathers on all four limbs|Three facial horns|An armored shell|A clubbed tail|Microraptor had long flight-like feathers on its forelimbs and hindlimbs.
Coelophysis|6|2|3|During which period did it live?|Late Triassic|Early Cretaceous|Late Cretaceous|Paleogene|Coelophysis was a slender early theropod from the Late Triassic.
Gallimimus|6|2|2|Which animal does its overall build resemble?|Ostrich|Crocodile|Elephant|Turtle|Gallimimus was a fast-looking, ostrich-like ornithomimid dinosaur.
Deinonychus|6|3|1|What was its signature feature?|Large curved second-toe claw|Three head horns|Huge tail club|Back plates|Deinonychus was a dromaeosaurid with prominent sickle-shaped toe claws.
Ornithomimus|6|3|3|What does its name roughly translate to?|Bird mimic|Heavy claw|Three horns|Fish eater|Ornithomimus had an ostrich-like build, and its name means bird mimic.
Protoceratops|6|3|3|Which larger dinosaur group did it belong to?|Ceratopsians|Sauropods|Ankylosaurs|Stegosaurs|Protoceratops was a relatively small, beaked ceratopsian.
Archaeopteryx|6|3|2|Which trait links it closely to modern birds?|Feathered wings|Toothless jaws|No tail|Hooves|Archaeopteryx is an early avialan dinosaur with feathered wings and reptilian features.
Lumos|7|0|0|What does the spell produce?|Light|Fire|Water|A shield|Lumos is the wand-lighting charm.
Accio|7|0|1|What is the effect of this charm?|Summons an object|Levitate an opponent|Repairs an object|Makes plants grow|Accio summons an object toward the caster.
Expelliarmus|7|0|0|What is the primary effect?|Disarms the target|Erases memory|Conjures water|Turns objects invisible|Expelliarmus is the disarming charm.
Expecto Patronum|7|0|1|Which creature is it especially effective against?|Dementors|Basilisks|Dragons|Werewolves|The Patronus Charm wards off Dementors.
Alohomora|7|1|0|What does this charm do?|Unlocks doors|Extinguishes light|Creates a shield|Repairs fabric|Alohomora is the unlocking charm.
Riddikulus|7|1|1|Which creature does it counter?|Boggart|Troll|Hippogriff|Basilisk|Riddikulus makes a boggart assume an amusing form.
Obliviate|7|1|1|Which faculty does it affect?|Memory|Hearing|Balance|Vision|Obliviate is a memory charm.
Protego|7|1|1|What is its basic function?|Creates a shield|Summons objects|Heals broken bones|Changes hair color|Protego is a protective shield charm.
Rictusempra|7|2|1|What does it cause?|Tickling|Invisibility|Silence|Levitation|Rictusempra is a tickling charm.
Diffindo|7|2|1|What is the intended effect?|Cuts or severs objects|Summons water|Creates flowers|Slows falling|Diffindo is the severing charm.
Petrificus Totalus|7|2|0|What happens to its target?|Their body becomes rigid|Their voice becomes louder|They forget their name|They float|Petrificus Totalus is the full body-bind curse.
Muffliato|7|2|3|What does it cause nearby listeners to hear?|Buzzing|Music|Silence|Their own name|Muffliato fills nearby ears with buzzing to conceal conversation.
Episkey|7|3|1|What kind of effect is it used for?|Healing minor injuries|Summoning animals|Changing the weather|Disarming opponents|Episkey is used to mend minor injuries.
Densaugeo|7|3|3|Which body part does it enlarge?|Teeth|Ears|Fingers|Nose|Densaugeo makes the target's teeth grow.
Aguamenti|7|3|0|What does it produce?|Water|Smoke|Ice|Sparks|Aguamenti produces a jet of water from the wand.
Silencio|7|3|0|What does the spell do?|Silences the target|Binds the body|Unlocks a door|Creates light|Silencio is a silencing charm.
Charizard|8|0|1|What is its original dual typing?|Fire / Flying|Fire / Dragon|Ground / Flying|Fire / Steel|Charizard's usual form is Fire/Flying, despite its dragon-like appearance.
Bulbasaur|8|0|1|What are its two types?|Grass / Poison|Grass / Ground|Grass / Fairy|Poison / Water|Bulbasaur is a Grass/Poison-type Pokémon.
Squirtle|8|0|0|Which type is it?|Water|Ice|Ground|Electric|Squirtle is a Water-type starter Pokémon.
Gengar|8|0|1|What are its two types?|Ghost / Poison|Ghost / Dark|Psychic / Ghost|Poison / Fairy|Gengar is a Ghost/Poison-type Pokémon.
Lapras|8|1|1|What are its two types?|Water / Ice|Water / Dragon|Water / Fairy|Ice / Flying|Lapras is a Water/Ice-type Pokémon.
Onix|8|1|1|Which Pokémon evolves from it?|Steelix|Golem|Aggron|Rhydon|Onix evolves into Steelix.
Arcanine|8|1|0|Which type is the original Kanto form?|Fire|Electric|Dark|Ground|The original Arcanine is a Fire-type Pokémon evolved from Growlithe.
Alakazam|8|1|1|What type is it?|Psychic|Ghost|Fairy|Electric|Alakazam is a Psychic-type Pokémon.
Solosis|8|2|1|What type is it?|Psychic|Poison|Ghost|Water|Solosis is a Psychic-type Pokémon with a cell-like appearance.
Espeon|8|2|1|Which Pokémon evolves into it?|Eevee|Abra|Riolu|Vulpix|Espeon is a Psychic-type evolution of Eevee.
Milotic|8|2|2|Which Pokémon evolves into it?|Feebas|Magikarp|Goldeen|Horsea|Milotic is a Water-type Pokémon that evolves from Feebas.
Kabutops|8|2|1|What is its dual typing?|Rock / Water|Bug / Rock|Rock / Ground|Water / Steel|Kabutops is a Rock/Water fossil Pokémon.
Zygarde|8|3|3|Which pair of types does it have?|Dragon / Ground|Dragon / Flying|Dragon / Steel|Ground / Poison|Zygarde is a Dragon/Ground-type Legendary Pokémon.
Nihilego|8|3|3|Which types does it have?|Rock / Poison|Water / Poison|Ghost / Rock|Psychic / Rock|Nihilego is a Rock/Poison Ultra Beast.
Xerneas|8|3|2|Which type is it?|Fairy|Psychic|Grass|Dragon|Xerneas is a Fairy-type Legendary Pokémon.
Toxicroak|8|3|3|What are its two types?|Poison / Fighting|Poison / Dark|Poison / Water|Fighting / Ground|Toxicroak is a Poison/Fighting-type Pokémon.
Medusa|9|0|0|What could her gaze do?|Turn people to stone|Make people sleep|Make people invisible|Grant immortality|In Greek mythology, Medusa's gaze petrified those who looked at her.
Poseidon|9|0|0|Which domain is he most associated with?|Sea|Underworld|Sky|Hearth|Poseidon is the Greek god associated with the sea and earthquakes.
Cerberus|9|0|1|What did he guard?|Entrance to the underworld|Mount Olympus|The Golden Fleece|The city of Troy|Cerberus was the multiheaded hound guarding the Greek underworld.
Anubis|9|0|1|Which mythology does he belong to?|Egyptian|Norse|Greek|Celtic|Anubis is an Egyptian deity associated with mummification and funerary rites.
Persephone|9|1|1|Which realm was she queen of?|Underworld|Sea|Sky|Forest|Persephone is queen of the Greek underworld and daughter of Demeter.
Hecate|9|1|1|Which domain is she often associated with?|Magic and crossroads|Seafaring|Agriculture|Metalworking|Hecate is a Greek goddess associated with magic, crossroads and the night.
Aphrodite|9|1|0|What is her chief domain?|Love and beauty|War and strategy|Harvest|Thunder|Aphrodite is the Greek goddess of love and beauty.
Fenrir|9|1|1|What kind of creature is he in Norse mythology?|Wolf|Snake|Eagle|Horse|Fenrir is the great wolf of Norse mythology.
Thanatos|9|2|1|What concept does he personify?|Death|Sleep|Victory|Time|Thanatos is the Greek personification of death.
Charon|9|2|1|What is his role?|Ferryman of the dead|Guardian of Olympus|Blacksmith of the gods|Messenger of Zeus|Charon ferries souls across the waters of the Greek underworld.
Arachne|9|2|2|Which craft was she famous for?|Weaving|Pottery|Sculpture|Music|In Greek myth, Arachne was a skilled weaver transformed into a spider.
Heimdall|9|2|3|What does he guard in Norse mythology?|Bifrost bridge|Yggdrasil's roots|The halls of Hel|Thor's hammer|Heimdall is the watchman of the gods and guardian of Bifrost.
Alecto|9|3|3|Which group does she belong to?|The Furies|The Muses|The Fates|The Graces|Alecto is one of the Greek Furies, associated with punishment and vengeance.
Amphisbaena|9|3|3|What is its characteristic appearance?|A serpent with a head at each end|A lion with eagle wings|A horse with a human torso|A bird with human arms|Amphisbaena is a mythical serpent with a head at each end of its body.
Eurydice|9|3|1|Which figure attempted to retrieve her from the underworld?|Orpheus|Heracles|Achilles|Bellerophon|Orpheus attempted to bring his wife Eurydice back from the underworld.
Jormungandr|9|3|2|What is this creature in Norse mythology?|World serpent|Giant wolf|Eight-legged horse|Fire giant|Jormungandr is the enormous serpent that encircles Midgard.
Atorvastatin|0|0|0|Which enzyme does it inhibit?|HMG-CoA reductase|Squalene epoxidase|Lipoprotein lipase|Acetyl-CoA carboxylase|Atorvastatin is a statin that inhibits HMG-CoA reductase, lowering LDL cholesterol.
Omeprazole|0|0|0|What does it irreversibly inhibit?|The parietal cell H+/K+ ATPase|The H2 histamine receptor|Carbonic anhydrase|The gastrin receptor|Omeprazole is a proton pump inhibitor that blocks the final step of gastric acid secretion.
Albuterol|0|0|0|Which receptor does it stimulate?|Beta-2 adrenergic|Alpha-1 adrenergic|Muscarinic M3|Beta-1 adrenergic|Albuterol is a short-acting beta-2 agonist that relaxes bronchial smooth muscle.
Warfarin|0|0|1|Which enzyme does it inhibit?|Vitamin K epoxide reductase|Thrombin|Factor Xa|Antithrombin|Warfarin blocks VKORC1, reducing functional clotting factors II, VII, IX and X plus proteins C and S.
Furosemide|0|0|1|Which transporter does it inhibit?|Na-K-2Cl cotransporter|Na-Cl cotransporter|Epithelial sodium channel|Aquaporin-2|Furosemide is a loop diuretic acting on NKCC2 in the thick ascending limb.
Levothyroxine|0|0|0|Which hormone does it replace?|Thyroxine (T4)|Cortisol|Parathyroid hormone|Calcitonin|Levothyroxine is synthetic T4, the standard treatment for hypothyroidism.
Sertraline|0|0|1|What is its mechanism?|Selective serotonin reuptake inhibition|Monoamine oxidase inhibition|Dopamine D2 antagonism|GABA-A potentiation|Sertraline is an SSRI used for depression, anxiety disorders, OCD and PTSD.
Prednisone|0|0|1|Which drug class is it?|Glucocorticoid|Mineralocorticoid antagonist|NSAID|Androgen|Prednisone is a prodrug converted to prednisolone, a glucocorticoid with broad anti-inflammatory effects.
Acetaminophen|0|0|1|Which antidote treats overdose?|N-acetylcysteine|Naloxone|Flumazenil|Fomepizole|N-acetylcysteine replenishes glutathione, which detoxifies the hepatotoxic metabolite NAPQI.
Amlodipine|0|0|1|Which adverse effect is classic?|Peripheral edema|Dry cough|Hyperkalemia|Hypoglycemia|Amlodipine is a dihydropyridine calcium channel blocker; ankle edema is its signature side effect.
Losartan|0|0|1|Which receptor does it block?|Angiotensin II type 1 (AT1)|Bradykinin B2|Mineralocorticoid receptor|Alpha-1 adrenergic|Losartan is an ARB; unlike ACE inhibitors it does not raise bradykinin, so cough is uncommon.
Metoprolol|0|1|1|Which receptor does it selectively block?|Beta-1 adrenergic|Beta-2 adrenergic|Alpha-1 adrenergic|Alpha-2 adrenergic|Metoprolol is a cardioselective beta blocker used for hypertension, angina, heart failure and rate control.
Spironolactone|0|1|2|Which endocrine side effect is characteristic?|Gynecomastia|Hypothyroidism|Hypercalcemia|Cushingoid features|Spironolactone blocks aldosterone receptors and has antiandrogen effects; it can also cause hyperkalemia.
Gabapentin|0|1|2|What is its main molecular target?|α2δ subunit of voltage-gated calcium channels|GABA-A receptor|Voltage-gated sodium channels|NMDA receptor|Despite its name, gabapentin does not act on GABA receptors; it binds the α2δ calcium channel subunit.
Hydrochlorothiazide|0|1|2|Which serum electrolyte does it tend to raise?|Calcium|Potassium|Sodium|Magnesium|Thiazides increase distal calcium reabsorption, so they can cause hypercalcemia while lowering potassium and sodium.
Doxycycline|0|1|1|Which ribosomal subunit does it target?|30S|50S|60S|40S|Doxycycline is a tetracycline that blocks aminoacyl-tRNA binding at the 30S subunit.
Vancomycin|0|1|1|What does it bind to block cell wall synthesis?|D-Ala-D-Ala ends of peptidoglycan precursors|Penicillin-binding proteins|The 30S ribosomal subunit|DNA gyrase|Vancomycin is a glycopeptide; resistance (as in VRE) comes from switching to D-Ala-D-Lac.
Haloperidol|0|1|1|Which receptor does it primarily block?|Dopamine D2|Serotonin 5-HT1A|Histamine H2|Mu opioid|Haloperidol is a high-potency typical antipsychotic with a high risk of extrapyramidal symptoms.
Naloxone|0|1|0|What does it reverse?|Opioid overdose|Benzodiazepine overdose|Heparin overdose|Acetaminophen toxicity|Naloxone is a competitive opioid receptor antagonist used to reverse respiratory depression.
Propranolol|0|1|2|Which best describes its receptor selectivity?|Nonselective beta blocker|Beta-1 selective blocker|Alpha-1 selective blocker|Beta-3 agonist|Propranolol blocks beta-1 and beta-2 receptors; it is used for tremor, migraine prevention and variceal bleeding prophylaxis.
Digoxin|0|1|2|Which pump does it inhibit?|Na+/K+ ATPase|H+/K+ ATPase|SERCA|Plasma membrane Ca2+ ATPase|Digoxin inhibits the Na+/K+ ATPase, raising intracellular calcium and contractility; toxicity can cause yellow-green vision.
Methotrexate|0|1|2|Which enzyme does it inhibit?|Dihydrofolate reductase|Thymidylate synthase|Ribonucleotide reductase|Xanthine oxidase|Methotrexate is a folate antagonist; leucovorin can rescue normal cells from toxicity.
Sumatriptan|0|1|2|Which receptors does it stimulate?|5-HT1B/1D|5-HT3|Dopamine D2|Histamine H1|Triptans constrict cranial vessels and inhibit trigeminal neuropeptide release to abort migraines.
Tamsulosin|0|1|2|Which receptor does it block?|Alpha-1A adrenergic|Beta-2 adrenergic|Muscarinic M2|Androgen receptor|Tamsulosin relaxes prostatic smooth muscle to relieve urinary symptoms of BPH.
Finasteride|0|1|1|Which enzyme does it inhibit?|5-alpha reductase|Aromatase|17-alpha hydroxylase|21-hydroxylase|Finasteride blocks conversion of testosterone to DHT, treating BPH and male-pattern hair loss.
Rifampin|0|2|1|Which harmless but striking effect can it cause?|Orange-red body fluids|Green urine|Blue skin discoloration|White stools|Rifampin inhibits bacterial DNA-dependent RNA polymerase and strongly induces cytochrome P450 enzymes.
Isoniazid|0|2|1|Which vitamin is given to prevent its neuropathy?|Pyridoxine (B6)|Thiamine (B1)|Cobalamin (B12)|Riboflavin (B2)|Isoniazid depletes pyridoxine, so B6 is coadministered to prevent peripheral neuropathy.
Empagliflozin|0|2|2|Which transporter does it inhibit?|SGLT2|SGLT1|GLUT4|NKCC2|Empagliflozin blocks renal glucose reabsorption in the proximal tubule and also benefits heart failure and CKD.
Sitagliptin|0|2|2|Which enzyme does it inhibit?|DPP-4|Alpha-glucosidase|Neprilysin|Glucokinase|Sitagliptin prolongs the action of endogenous incretins such as GLP-1.
Semaglutide|0|2|1|Which hormone receptor does it activate?|GLP-1|Amylin|Glucagon|Ghrelin|Semaglutide is a GLP-1 receptor agonist used for type 2 diabetes and weight management.
Dabigatran|0|2|2|What does it directly inhibit?|Thrombin|Factor Xa|Vitamin K epoxide reductase|Plasminogen|Dabigatran is an oral direct thrombin inhibitor; idarucizumab reverses it.
Rivaroxaban|0|2|2|Which clotting factor does it directly inhibit?|Factor Xa|Thrombin|Factor VIIa|Factor XIIa|Rivaroxaban is an oral direct factor Xa inhibitor; andexanet alfa can reverse it.
Montelukast|0|2|2|Which receptor does it block?|Cysteinyl leukotriene receptor (CysLT1)|Histamine H1|Muscarinic M3|IL-5 receptor|Montelukast is used for asthma and allergic rhinitis and carries a warning for neuropsychiatric effects.
Colchicine|0|2|2|Which cytoskeletal process does it inhibit?|Microtubule polymerization|Actin polymerization|Intermediate filament assembly|Myosin ATPase activity|Colchicine binds tubulin, impairing neutrophil migration in gout flares and pericarditis.
Bupropion|0|2|2|Which risk limits its use in eating disorders?|Lowered seizure threshold|Severe hypoglycemia|Hyperprolactinemia|Agranulocytosis|Bupropion inhibits norepinephrine and dopamine reuptake and is used for depression and smoking cessation.
Fluconazole|0|2|1|Which fungal enzyme does it inhibit?|Lanosterol 14-alpha-demethylase|Squalene epoxidase|Beta-glucan synthase|Chitin synthase|Fluconazole is an azole antifungal that blocks ergosterol synthesis. A medication, not a fungus.
Ivermectin|0|2|2|Which worm infection is it commonly used to treat?|Strongyloidiasis|Schistosomiasis|Hydatid disease|Fascioliasis|Ivermectin opens glutamate-gated chloride channels in invertebrates; it treats strongyloidiasis, onchocerciasis and scabies.
Oseltamivir|0|2|1|Which viral enzyme does it inhibit?|Neuraminidase|Reverse transcriptase|Integrase|RNA-dependent RNA polymerase|Oseltamivir prevents release of new influenza virions from infected cells.
Tamoxifen|0|2|2|How does it act in breast tissue?|Estrogen receptor antagonist|Aromatase inhibitor|GnRH agonist|HER2 antibody|Tamoxifen is a SERM: antagonist in breast but partial agonist in endometrium, raising endometrial cancer risk.
Imatinib|0|2|2|Which fusion protein is its classic target?|BCR-ABL|PML-RARA|EML4-ALK|EWS-FLI1|Imatinib is a tyrosine kinase inhibitor that transformed treatment of chronic myeloid leukemia.
Clozapine|0|2|1|Which adverse effect requires blood count monitoring?|Agranulocytosis|Thrombocytosis|Polycythemia|Eosinophilia|Clozapine is an atypical antipsychotic reserved for treatment-resistant schizophrenia.
Phenytoin|0|2|2|Which oral adverse effect is classic?|Gingival hyperplasia|Black hairy tongue|Parotid swelling|Tongue fasciculations|Phenytoin blocks voltage-gated sodium channels and has nonlinear (zero-order at high doses) kinetics.
Hydroxychloroquine|0|2|2|Which organ is screened for long-term toxicity?|Retina|Liver|Kidneys|Thyroid|Hydroxychloroquine, used for lupus and rheumatoid arthritis, can cause retinopathy with long-term use.
Sacubitril|0|3|3|Which enzyme does it inhibit?|Neprilysin|Angiotensin-converting enzyme|Renin|Endothelin-converting enzyme|Sacubitril is paired with valsartan; blocking neprilysin raises natriuretic peptide levels in heart failure.
Natalizumab|0|3|3|Which molecule does it target?|Alpha-4 integrin|CD20|CD52|S1P receptor|Natalizumab treats MS and Crohn disease; it raises the risk of PML from JC virus.
Ivabradine|0|3|3|Which current does it inhibit?|Funny current (If) in the SA node|L-type calcium current|Delayed rectifier potassium current|Fast sodium current|Ivabradine slows heart rate without lowering contractility; it can cause luminous visual phenomena.
Ranolazine|0|3|3|Which current does it inhibit?|Late sodium current|Funny current|Transient outward potassium current|T-type calcium current|Ranolazine reduces calcium overload in ischemic myocytes and is used for chronic angina.
Fomepizole|0|3|2|Which enzyme does it inhibit?|Alcohol dehydrogenase|Aldehyde dehydrogenase|Cytochrome P450 2E1|Catalase|Fomepizole prevents formation of toxic metabolites in methanol and ethylene glycol poisoning.
Dantrolene|0|3|2|Which receptor does it block?|Ryanodine receptor (RyR1)|Nicotinic acetylcholine receptor|Dihydropyridine receptor|IP3 receptor|Dantrolene stops calcium release from the sarcoplasmic reticulum and treats malignant hyperthermia.
Bosentan|0|3|3|Which receptors does it antagonize?|Endothelin receptors|Prostacyclin receptors|Thromboxane receptors|Adenosine A2A receptors|Bosentan treats pulmonary arterial hypertension and requires liver function monitoring.
Teriparatide|0|3|2|It is an analogue of which hormone?|Parathyroid hormone|Calcitonin|Calcitriol|Growth hormone|Given intermittently, this PTH analogue stimulates bone formation in severe osteoporosis.
Sugammadex|0|3|3|What does it reverse?|Rocuronium or vecuronium blockade|Succinylcholine blockade|Opioid sedation|Benzodiazepine sedation|Sugammadex is a modified cyclodextrin that encapsulates aminosteroid neuromuscular blockers.
Cinacalcet|0|3|3|Which receptor does it sensitize?|Calcium-sensing receptor|Vitamin D receptor|PTH receptor|Calcitonin receptor|Cinacalcet makes parathyroid cells more sensitive to calcium, lowering PTH in hyperparathyroidism.
Tolvaptan|0|3|3|Which receptor does it block?|Vasopressin V2|Vasopressin V1a|Oxytocin receptor|Mineralocorticoid receptor|Tolvaptan causes free water excretion and is used for hyponatremia (such as SIADH) and ADPKD.
Abatacept|0|3|3|Which costimulatory interaction does it block?|CD80/86 binding to CD28|CD40 binding to CD40L|PD-1 binding to PD-L1|LFA-1 binding to ICAM-1|Abatacept is a CTLA-4-Ig fusion protein used in rheumatoid arthritis.
Eculizumab|0|3|3|Which complement protein does it block?|C5|C3|C1q|C9|Eculizumab treats PNH and atypical HUS; patients need meningococcal vaccination.
Rasburicase|0|3|2|What does it convert uric acid into?|Allantoin|Xanthine|Hypoxanthine|Urea|Rasburicase is a recombinant urate oxidase used in tumor lysis syndrome; avoid in G6PD deficiency.
Saccharomyces cerevisiae|1|0|2|Antibodies against it (ASCA) are associated with which disease?|Crohn disease|Ulcerative colitis|Celiac disease|Primary biliary cholangitis|Baker's and brewer's yeast; anti-Saccharomyces cerevisiae antibodies are more typical of Crohn disease.
Mucor|1|0|1|Which patients are classically at risk of rhinocerebral infection?|Those with diabetic ketoacidosis|Those with iron deficiency|Those with hypothyroidism|Those with sickle cell trait|Mucor is a mold that causes angioinvasive mucormycosis, especially in DKA and neutropenia.
Candida auris|1|0|1|Why is it a major public health concern?|Multidrug resistance and hospital outbreaks|It forms spherules in tissue|It causes ringworm in children|It is spread by mosquitoes|Candida auris persists on surfaces, spreads in healthcare facilities and is often resistant to several antifungal classes.
Aspergillus flavus|1|0|2|Which toxin does it produce?|Aflatoxin|Ergotamine|Amatoxin|Psilocybin|Aflatoxin contaminates stored grains and peanuts and causes TP53 mutations linked to hepatocellular carcinoma.
Cryptococcus gattii|1|0|2|Which tree is classically associated with it?|Eucalyptus|Oak|Pine|Maple|Cryptococcus gattii can infect immunocompetent people and caused outbreaks in the Pacific Northwest.
Psilocybe cubensis|1|0|2|Its main psychoactive compound acts mainly on which receptor?|Serotonin 5-HT2A|Dopamine D2|Mu opioid|NMDA|Psilocybe mushrooms contain psilocybin, which is converted to psilocin, a 5-HT2A agonist.
Amanita phalloides|1|1|2|Its amatoxins inhibit which enzyme?|RNA polymerase II|DNA polymerase III|Topoisomerase II|Reverse transcriptase|The death cap mushroom causes delayed, potentially fatal liver failure.
Claviceps purpurea|1|1|1|Eating grain contaminated by it causes what?|Ergotism|Botulism|Aflatoxicosis|Scurvy|This rye fungus makes ergot alkaloids that cause vasoconstriction and hallucinations (St. Anthony's fire).
Paracoccidioides brasiliensis|1|1|2|What is its classic yeast appearance?|Multiple buds like a ship's wheel|Broad-based single bud|Spherules with endospores|Narrow-based bud with a thick capsule|A dimorphic fungus of Latin America known for its pilot's-wheel budding.
Fusarium|1|1|2|Which eye infection does it classically cause in contact lens wearers?|Keratitis|Retinoblastoma|Optic neuritis|Conjunctival papilloma|Fusarium is a mold that also causes disseminated infection in neutropenic patients.
Alternaria|1|1|2|Which condition is it most classically linked to?|Allergic asthma|Valley fever|Thrush|Ringworm|Alternaria is a common outdoor dark mold and a major allergen in severe asthma.
Trichosporon|1|1|2|Which hair infection does it cause?|White piedra|Black piedra|Tinea capitis|Tinea barbae|Trichosporon forms soft white nodules on hair shafts and can cause fungemia in neutropenic patients.
Saccharomyces boulardii|1|1|1|How is it used clinically?|As a probiotic|As an antifungal drug|As a vaccine|As an antiparasitic drug|This probiotic yeast is used to help prevent antibiotic-associated diarrhea; it can rarely cause fungemia.
Cladosporium|1|1|2|What color are its colonies?|Olive-green to black|Bright pink|Pure white and cottony|Bright yellow|Cladosporium is a dematiaceous mold and one of the most common airborne fungi.
Ophiocordyceps|1|1|0|Which animal does it famously infect and manipulate?|Ants|Frogs|Bats|Bees|The zombie-ant fungus drives infected ants to climb and clamp onto vegetation before it sprouts from their heads.
Tolypocladium inflatum|1|2|2|Which drug was originally isolated from it?|Cyclosporine|Tacrolimus|Sirolimus|Penicillin|This soil fungus gave us cyclosporine, a calcineurin inhibitor used in transplantation.
Fonsecaea pedrosoi|1|2|2|Which disease does it cause?|Chromoblastomycosis|Tinea versicolor|Sporotrichosis|Mucormycosis|Chromoblastomycosis causes warty skin lesions with copper-colored sclerotic (medlar) bodies in tissue.
Madurella mycetomatis|1|2|2|Which disease does it cause?|Eumycetoma (Madura foot)|Chromoblastomycosis|Tinea pedis|Lymphatic filariasis|Mycetoma causes swelling, sinus tracts and grains, usually on the foot.
Hortaea werneckii|1|2|2|Which superficial infection does it cause?|Tinea nigra|Tinea versicolor|White piedra|Tinea corporis|Tinea nigra causes painless brown-black patches, usually on the palms.
Piedraia hortae|1|2|2|Which infection does it cause?|Black piedra|White piedra|Tinea nigra|Tinea capitis|Black piedra produces hard dark nodules on the hair shaft.
Exophiala|1|2|2|Which pigment makes this black yeast dark?|Melanin|Pyocyanin|Carotenoids|Prodigiosin|Exophiala is a dematiaceous fungus that can cause phaeohyphomycosis.
Lichtheimia|1|2|3|Which fungal order does it belong to?|Mucorales|Onygenales|Eurotiales|Saccharomycetales|Formerly called Absidia, Lichtheimia is one of the causes of mucormycosis.
Rhodotorula|1|2|2|What color are its colonies?|Pink to coral red|Black|Blue-green|Yellow-green|Rhodotorula is a carotenoid-pigmented yeast associated with catheter-related fungemia.
Geotrichum|1|2|3|Which spores form as its hyphae fragment?|Arthroconidia|Sporangiospores|Chlamydospores only|Germ tubes|Geotrichum is a yeast-like fungus found in soil and dairy products.
Batrachochytrium dendrobatidis|1|2|1|Which animals has it devastated worldwide?|Amphibians|Bats|Honeybees|Corals|This chytrid fungus causes chytridiomycosis and has driven many frog species to extinction.
Neurospora crassa|1|2|2|Experiments with it supported which famous hypothesis?|One gene, one enzyme|Endosymbiotic theory|Germ theory of disease|Spontaneous generation|Beadle and Tatum used this bread mold to link genes to enzymes.
Scopulariopsis|1|2|2|Which infection does it typically cause?|Onychomycosis|Meningitis|Endocarditis|Pneumonia|Scopulariopsis brevicaulis is a nondermatophyte mold that infects nails.
Rhizomucor|1|2|2|Which disease does it cause?|Mucormycosis|Histoplasmosis|Sporotrichosis|Chromoblastomycosis|Rhizomucor is a thermotolerant member of the Mucorales.
Emergomyces|1|2|2|In which patients is it most often seen?|People with advanced HIV|People with cystic fibrosis|People with sickle cell disease|People with hemochromatosis|An emerging dimorphic fungus, especially in South Africa, causing disseminated disease.
Cunninghamella|1|2|2|Which antifungal is preferred initial therapy for the disease it causes?|Amphotericin B|Fluconazole|Caspofungin|Voriconazole|Cunninghamella causes aggressive mucormycosis; voriconazole lacks activity against the Mucorales.
Lomentospora prolificans|1|3|2|What makes it so notorious?|Resistance to nearly all antifungals|It is used as a probiotic|It causes tinea versicolor|It produces penicillin|Formerly Scedosporium prolificans, it causes hard-to-treat infections in immunocompromised hosts.
Basidiobolus ranarum|1|3|2|Its species name refers to which animal?|Frogs|Rats|Bats|Birds|Found in amphibian and reptile guts, it can cause subcutaneous and gastrointestinal infection.
Conidiobolus|1|3|3|Which region does conidiobolomycosis classically affect?|Nose and face|Feet|Scalp|Genitals|Conidiobolus coronatus causes chronic rhinofacial swelling, mostly in tropical regions.
Apophysomyces|1|3|3|What is the classic setting for infection?|Traumatic wounds contaminated with soil|Bird droppings|Near-drowning|Rose thorn punctures|Apophysomyces caused necrotizing wound infections after the 2011 Joplin tornado.
Phialophora verrucosa|1|3|2|Which disease does it cause?|Chromoblastomycosis|Tinea capitis|Coccidioidomycosis|Candidiasis|A dematiaceous mold that forms vase-shaped phialides with collarettes.
Ustilago maydis|1|3|1|Which crop does it infect?|Corn|Wheat|Rice|Potatoes|Corn smut forms swollen galls eaten as a delicacy called huitlacoche.
Sporothrix brasiliensis|1|3|2|Which animal is its main source of human infection?|Cats|Dogs|Bats|Armadillos|Cat-transmitted sporotrichosis has spread widely in Brazil and South America.
Nakaseomyces glabratus|1|3|2|What was its former name?|Candida glabrata|Candida albicans|Candida auris|Candida tropicalis|A common cause of candidemia that often has reduced susceptibility to fluconazole.
Puccinia graminis|1|3|1|Which disease does it cause?|Wheat stem rust|Corn smut|Dutch elm disease|Potato late blight|Stem rust has caused major wheat famines; the Ug99 strain threatened global harvests.
Lacazia loboi|1|3|3|Besides humans, which animals classically develop a similar disease?|Dolphins|Cats|Bats|Horses|Lobomycosis causes keloid-like skin nodules, mostly in the Amazon basin.
Pseudallescheria boydii|1|3|3|Besides pneumonia, which chronic infection does it commonly cause?|Eumycetoma|Tinea versicolor|White piedra|Thrush|Part of the Scedosporium apiospermum complex and a leading cause of eumycetoma in the United States.
Cladophialophora bantiana|1|3|3|Which organ does it classically infect?|Brain|Kidney|Liver|Bladder|A dark mold that causes cerebral phaeohyphomycosis, often presenting as a brain abscess.
Pichia kudriavzevii|1|3|3|Which antifungal is it intrinsically resistant to?|Fluconazole|Amphotericin B|Micafungin|Caspofungin|Formerly Candida krusei, it is intrinsically resistant to fluconazole.
Femur|2|0|2|A femoral neck fracture threatens which artery?|Medial circumflex femoral|Popliteal|Superior gluteal|Deep circumflex iliac|The medial circumflex femoral artery supplies most of the femoral head, so neck fractures risk avascular necrosis.
Clavicle|2|0|1|Where does it most commonly fracture?|Middle third|Medial third|Sternal end|Acromial facet|The collarbone is one of the most commonly fractured bones, usually in its middle third.
Sternum|2|0|0|Which part is the most inferior?|Xiphoid process|Manubrium|Body|Jugular notch|The sternum has three parts: manubrium, body and xiphoid process.
Tibia|2|0|1|Which landmark forms the inner ankle bump?|Medial malleolus|Lateral malleolus|Calcaneal tuberosity|Tibial tuberosity|The tibia is the weight-bearing shinbone; the lateral malleolus belongs to the fibula.
Biceps brachii|2|0|1|Which nerve innervates it?|Musculocutaneous|Radial|Median|Axillary|The biceps flexes the elbow and is a powerful supinator of the forearm.
Gastrocnemius|2|0|1|Which tendon does it form with the soleus?|Calcaneal (Achilles)|Patellar|Quadriceps|Iliotibial|The calf muscle plantarflexes the foot and crosses both the knee and ankle.
Trapezius|2|0|1|Which cranial nerve innervates it?|Accessory (CN XI)|Facial (CN VII)|Hypoglossal (CN XII)|Vagus (CN X)|The trapezius elevates, retracts and rotates the scapula.
Mandible|2|0|0|Which joint does it form with the temporal bone?|Temporomandibular|Atlanto-occipital|Sternoclavicular|Zygomaticomaxillary|The jawbone is the only freely movable bone of the skull.
Pectoralis major|2|1|2|Which nerves innervate it?|Medial and lateral pectoral|Long thoracic|Thoracodorsal|Dorsal scapular|The pectoralis major adducts and medially rotates the arm.
Latissimus dorsi|2|1|2|Which nerve innervates it?|Thoracodorsal|Long thoracic|Axillary|Suprascapular|The lats extend, adduct and medially rotate the arm.
Sternocleidomastoid|2|1|2|Contracting the right one turns the face which way?|To the left|To the right|Straight up|Straight down|Each SCM rotates the head to the opposite side; it is innervated by CN XI.
Supraspinatus|2|1|1|Which motion does it initiate?|The first ~15 degrees of arm abduction|External rotation|Internal rotation|Arm adduction|It is the most commonly injured rotator cuff muscle.
Gluteus maximus|2|1|2|Which nerve innervates it?|Inferior gluteal|Superior gluteal|Femoral|Obturator|The gluteus maximus is the main extensor of the hip, used in climbing stairs and rising from a chair.
Rectus femoris|2|1|1|Which two joints does it cross?|Hip and knee|Knee and ankle|Hip and sacroiliac|Ankle and subtalar|The only quadriceps muscle that crosses the hip, it flexes the hip and extends the knee.
Soleus|2|1|1|What is its main action?|Plantarflexion of the ankle|Dorsiflexion of the ankle|Knee extension|Hip flexion|The soleus lies deep to the gastrocnemius and helps pump venous blood from the legs.
Hamate|2|1|2|Which nerve runs near its hook through Guyon canal?|Ulnar|Radial|Median|Musculocutaneous|The hamate is a carpal bone; its hook can fracture in golfers and baseball players.
Scaphoid|2|1|1|Tenderness in which area suggests its fracture?|Anatomic snuffbox|Cubital fossa|Olecranon|Hypothenar eminence|The scaphoid is the most commonly fractured carpal bone and is prone to avascular necrosis.
Calcaneus|2|1|1|Which bone sits directly on top of it?|Talus|Navicular|Medial cuneiform|Cuboid|The calcaneus is the heel bone and the largest tarsal bone.
Buccinator|2|1|2|Which cranial nerve innervates it?|Facial (CN VII)|Trigeminal V3|Glossopharyngeal (CN IX)|Hypoglossal (CN XII)|The buccinator compresses the cheek; the parotid duct pierces it.
Diaphragm|2|0|1|Which spinal roots supply the phrenic nerve?|C3 to C5|T1 to T2|C5 to C7|L1 to L2|"C3, 4, 5 keeps the diaphragm alive." Its irritation can refer pain to the shoulder.
Tibialis anterior|2|2|2|Which nerve innervates it?|Deep fibular (peroneal)|Superficial fibular|Tibial|Sural|It dorsiflexes and inverts the foot; weakness causes foot drop.
Serratus anterior|2|2|1|Injury to its nerve causes what?|Winged scapula|Wrist drop|Claw hand|Foot drop|The serratus anterior is supplied by the long thoracic nerve and holds the scapula against the chest wall.
Teres minor|2|2|2|Which nerve innervates it?|Axillary|Suprascapular|Upper subscapular|Thoracodorsal|A rotator cuff muscle that externally rotates the arm.
Pronator teres|2|2|2|Which nerve passes between its two heads?|Median|Ulnar|Radial|Musculocutaneous|Compression here causes pronator syndrome.
Adductor longus|2|2|1|Which nerve innervates it?|Obturator|Femoral|Sciatic|Pudendal|A medial thigh muscle commonly strained in groin injuries.
Iliopsoas|2|2|0|What is its primary action?|Hip flexion|Hip extension|Knee flexion|Hip abduction|The iliopsoas is the strongest hip flexor; the psoas sign can indicate appendicitis.
Platysma|2|2|1|Which nerve innervates it?|Facial (cervical branch)|Accessory|Ansa cervicalis|Trigeminal V3|A thin superficial neck muscle that tenses the skin of the neck.
Talus|2|2|2|What is unusual about it?|No muscles attach to it|It is the largest tarsal bone|It forms the heel|It is a sesamoid bone|The talus links the leg to the foot at the ankle joint.
Lunate|2|2|2|Its dislocation can compress which nerve?|Median|Ulnar|Radial|Axillary|The lunate is the most commonly dislocated carpal bone, with risk of acute carpal tunnel syndrome.
Gracilis|2|2|2|Its tendon contributes to which structure?|Pes anserinus|Iliotibial band|Linea aspera|Rotator cuff|A long, thin adductor of the thigh innervated by the obturator nerve; often used for grafts.
Coracobrachialis|2|2|2|Which nerve classically pierces it?|Musculocutaneous|Median|Radial|Axillary|It flexes and adducts the arm at the shoulder.
Flexor digitorum profundus|2|2|2|Which finger joints does it uniquely flex?|Distal interphalangeal|Metacarpophalangeal only|Carpometacarpal|Wrist only|It has dual innervation: median (anterior interosseous) and ulnar.
Orbicularis oculi|2|2|1|Which nerve innervates it?|Facial|Oculomotor|Trochlear|Abducens|The orbicularis oculi closes the eyelids; Bell palsy can prevent eye closure.
Palmaris longus|2|3|2|What makes it notable?|It is absent in a portion of people|It moves only the thumb|It is innervated by the radial nerve|It is the strongest wrist extensor|Missing in roughly 15% of people, it is a popular tendon graft donor.
Plantaris|2|3|3|What is its most distinctive feature?|A very long, thin tendon|A huge fan-shaped belly|It is a sesamoid bone|It inserts on the patella|Its slender tendon is sometimes called the "freshman's nerve" by anatomy students.
Lumbricals|2|3|3|What is their action on the fingers?|Flex the MCP joints and extend the IP joints|Extend the MCP joints and flex the IP joints|Abduct the fingers only|Oppose the thumb|The lumbricals arise from the flexor digitorum profundus tendons.
Levator scapulae|2|3|2|Which nerve primarily innervates it?|Dorsal scapular|Long thoracic|Suprascapular|Axillary|It elevates the scapula and is a common source of neck pain.
Cricothyroid|2|3|3|Which nerve innervates it?|External branch of the superior laryngeal|Recurrent laryngeal|Hypoglossal|Glossopharyngeal|The only intrinsic laryngeal muscle not supplied by the recurrent laryngeal nerve; it tenses the vocal cords.
Stapedius|2|3|2|What happens when it is paralyzed?|Hyperacusis|Total deafness|Vertigo|Tinnitus only|The smallest skeletal muscle in the body, it is innervated by the facial nerve and dampens stapes movement.
Pisiform|2|3|2|Which tendon is it embedded in?|Flexor carpi ulnaris|Flexor carpi radialis|Palmaris longus|Extensor carpi ulnaris|The pisiform is a pea-shaped sesamoid carpal bone.
Digastric|2|3|3|Which nerve supplies its posterior belly?|Facial|Trigeminal V3|Hypoglossal|Ansa cervicalis|The anterior belly gets V3 (nerve to mylohyoid), reflecting its dual embryologic origin.
Lateral pterygoid|2|3|2|Which jaw movement does it produce?|Opening and protrusion|Closing|Retraction only|Elevation|The only muscle of mastication that helps open the mouth.
Quadratus lumborum|2|3|2|Which rib does it attach to?|12th rib|1st rib|7th rib|10th rib|It laterally flexes the spine and is a frequent source of low back pain.
Tensor fasciae latae|2|3|3|Which nerve innervates it?|Superior gluteal|Inferior gluteal|Femoral|Obturator|It tenses the iliotibial band and assists hip flexion and abduction.
Ethmoid|2|3|2|Which part transmits the olfactory nerves?|Cribriform plate|Sella turcica|Foramen ovale|Optic canal|Cribriform plate fractures can cause anosmia and CSF rhinorrhea.
Posterior cricoarytenoid|2|3|2|What is unique about its action?|It is the only muscle that abducts the vocal cords|It is the only muscle that closes the glottis|It raises the larynx|It tilts the epiglottis|Bilateral paralysis can obstruct the airway.
Ascaris lumbricoides|3|0|2|Larval migration through the lungs can cause which syndrome?|Löffler syndrome|Goodpasture syndrome|Kartagener syndrome|Löfgren syndrome|The giant roundworm is acquired by swallowing eggs; heavy loads can obstruct the bowel.
Trypanosoma cruzi|3|0|1|Which insect transmits it?|Triatomine (kissing) bug|Tsetse fly|Sand fly|Blackfly|Chagas disease can cause dilated cardiomyopathy, megaesophagus and megacolon years later.
Leishmania|3|0|1|Which insect transmits it?|Sand fly|Tsetse fly|Anopheles mosquito|Kissing bug|Leishmania lives as amastigotes inside macrophages.
Pediculus humanus capitis|3|0|1|Where are its eggs (nits) attached?|Hair shafts|Skin folds|Clothing seams|Bedding|The head louse spreads by direct head-to-head contact.
Sarcoptes scabiei|3|0|1|What is a first-line topical treatment?|Permethrin|Mupirocin|Clotrimazole|Hydrocortisone|The scabies mite burrows in skin, causing intense itching that is worse at night.
Ancylostoma duodenale|3|0|1|Which lab finding is classic in heavy infection?|Iron-deficiency anemia|Macrocytic anemia|Thrombocytosis|Hypercalcemia|This hookworm attaches to the intestinal wall and feeds on blood.
Necator americanus|3|0|1|How does infection usually begin?|Larvae penetrate the skin, often of bare feet|Eating undercooked pork|A mosquito bite|Inhaling eggs in dust|The New World hookworm causes chronic blood loss and iron-deficiency anemia.
Trichuris trichiura|3|0|2|Heavy infection in children can cause what?|Rectal prolapse|Hydatid cysts|Elephantiasis|Blindness|The whipworm is spread by eggs in contaminated soil.
Trypanosoma brucei|3|0|1|Which insect transmits it?|Tsetse fly|Kissing bug|Sand fly|Blackfly|It causes African sleeping sickness and evades immunity by switching its surface glycoproteins.
Diphyllobothrium latum|3|0|2|Which vitamin deficiency can it cause?|Vitamin B12|Vitamin C|Vitamin D|Vitamin K|The fish tapeworm is acquired from raw or undercooked freshwater fish.
Taenia saginata|3|0|1|How is it acquired?|Eating undercooked beef|Eating undercooked pork|Drinking water with copepods|Walking barefoot|The beef tapeworm does not cause cysticercosis, unlike Taenia solium.
Naegleria fowleri|3|1|1|How does it reach the brain?|Through the nose and cribriform plate|Through a mosquito bite|By swallowing contaminated food|Through a skin wound|Swimming in warm fresh water can lead to nearly always fatal primary amebic meningoencephalitis.
Acanthamoeba|3|1|1|Which infection does it classically cause in contact lens wearers?|Keratitis|Otitis externa|Conjunctival lymphoma|Optic neuritis|Acanthamoeba also causes granulomatous amebic encephalitis in immunocompromised people.
Toxocara canis|3|1|1|Which animal is its definitive host?|Dogs|Cats|Pigs|Cattle|Swallowed eggs cause visceral or ocular larva migrans, mostly in children.
Fasciola hepatica|3|1|2|Which food is classically linked to infection?|Watercress|Undercooked pork|Raw crab|Unpasteurized milk|The sheep liver fluke migrates through the liver into the bile ducts.
Clonorchis sinensis|3|1|2|Chronic infection raises the risk of which cancer?|Cholangiocarcinoma|Hepatocellular carcinoma|Gastric adenocarcinoma|Bladder cancer|This Chinese liver fluke comes from raw or undercooked freshwater fish.
Trichinella spiralis|3|1|1|Where do its larvae encyst?|Skeletal muscle|Liver|Brain|Lungs|Trichinosis comes from undercooked pork or wild game and causes myalgia, periorbital edema and eosinophilia.
Loa loa|3|1|1|What famous sign does it cause?|A worm visibly crossing the eye|Bloody urine|Rice-water stools|A painless chancre|The African eye worm is spread by deer flies and causes Calabar swellings.
Schistosoma mansoni|3|1|2|Chronic infection mainly damages which organ?|Liver (periportal fibrosis)|Bladder|Lungs|Heart|Eggs lodge in the portal circulation, causing pipestem fibrosis and portal hypertension.
Hymenolepis nana|3|1|2|What is unusual about its life cycle?|It can complete its life cycle in one host|It requires three intermediate hosts|It needs a tsetse fly|It only infects fish|The dwarf tapeworm is the most common tapeworm in humans.
Dermatobia hominis|3|1|2|How do its eggs reach the host?|Carried by mosquitoes or other insects|Laid directly in food|Inhaled from dust|Passed in breast milk|The human botfly larva develops in a boil-like skin lesion.
Pthirus pubis|3|1|2|Besides pubic hair, which hair can it infest?|Eyelashes|Scalp hair only|Fingernails|Nasal hair only|The crab louse is spread mainly through sexual contact.
Plasmodium vivax|3|1|2|What allows it to relapse months later?|Dormant liver hypnozoites|Encysted larvae in muscle|Spores in the lungs|Eggs in the bladder|Primaquine or tafenoquine is needed to clear hypnozoites; check G6PD status first.
Paragonimus westermani|3|2|2|How is it typically acquired?|Eating raw or undercooked crab or crayfish|Walking barefoot|Mosquito bites|Drinking unpasteurized milk|The lung fluke causes cough and hemoptysis that can mimic tuberculosis.
Brugia malayi|3|2|1|What transmits it?|Mosquitoes|Blackflies|Sand flies|Tsetse flies|Like Wuchereria, Brugia causes lymphatic filariasis and elephantiasis.
Angiostrongylus cantonensis|3|2|2|Which syndrome does it classically cause?|Eosinophilic meningitis|Hemolytic uremic syndrome|Toxic shock syndrome|Guillain-Barré syndrome|The rat lungworm is acquired by eating raw snails or slugs, or contaminated produce.
Anisakis|3|2|1|How is it acquired?|Eating raw or undercooked marine fish|Walking barefoot|Mosquito bites|Drinking unfiltered water|Anisakiasis causes sudden abdominal pain hours after eating raw fish such as sushi.
Balantidium coli|3|2|2|What makes it unique among human parasites?|It is the only ciliate known to infect humans|It is the only flagellate|It lacks a nucleus|It lives only in the brain|Pigs are its main reservoir; it can cause dysentery.
Cystoisospora belli|3|2|2|Which patients get severe chronic diarrhea from it?|People with AIDS|Pregnant women only|Infants only|Athletes|Its oocysts are modified acid-fast positive; TMP-SMX is the treatment.
Plasmodium knowlesi|3|2|2|Which animals are its natural hosts?|Macaque monkeys|Rats|Bats|Dogs|This Southeast Asian malaria parasite has a 24-hour cycle and can cause severe disease.
Leishmania donovani|3|2|1|Which organ becomes massively enlarged?|Spleen|Thyroid|Kidney|Heart|It causes visceral leishmaniasis (kala-azar) with fever, weight loss and pancytopenia.
Opisthorchis viverrini|3|2|2|Where is infection most common?|Southeast Asia (such as Thailand and Laos)|Northern Europe|West Africa|South America|This liver fluke from raw fish is a major cause of cholangiocarcinoma in the Mekong region.
Dipylidium caninum|3|2|2|How do children usually become infected?|Swallowing an infected flea|Eating undercooked beef|Mosquito bites|Swimming in lakes|The dog tapeworm passes proglottids that look like rice or cucumber seeds.
Gnathostoma spinigerum|3|2|3|What manifestation is classic?|Migratory subcutaneous swellings|Bloody urine|Rice-water stools|Chancre at the bite site|Acquired from raw fish, frogs or poultry, mostly in Southeast Asia and Latin America.
Baylisascaris procyonis|3|2|2|Which animal is its definitive host?|Raccoons|Cats|Pigs|Cattle|The raccoon roundworm can cause severe neural larva migrans in children.
Tunga penetrans|3|2|2|What does it do?|Burrows into skin, usually of the feet|Lives in the lungs|Infects red blood cells|Lives in the bladder|The sand flea causes tungiasis in tropical regions.
Demodex folliculorum|3|2|2|Where does it live?|Hair follicles, especially of the face|The bloodstream|The small intestine|The lungs|This tiny mite lives on most adults and is linked to rosacea and blepharitis.
Spirometra|3|3|3|Which practice is classically linked to infection?|Applying raw frog flesh as a poultice|Eating watercress|Handling rabbits|Swimming in hot springs|Its larvae cause sparganosis, often a migratory subcutaneous nodule.
Cymothoa exigua|3|3|1|What does it famously do to fish?|Replaces the fish's tongue|Eats the fish's eyes|Lives in its swim bladder|Turns its scales blue|The tongue-eating louse is a crustacean that attaches to the tongue and functions in its place.
Leucochloridium paradoxum|3|3|2|What does it do to infected snails?|Makes their eyestalks pulsate like caterpillars|Turns their shells transparent|Makes them glow|Causes them to grow wings|The pulsing broodsacs attract birds, which eat them and complete the life cycle.
Linguatula serrata|3|3|3|To which group does this "tongue worm" belong?|Pentastomids (crustacean relatives)|Tapeworms|Flukes|Roundworms|Eating raw liver can cause nasopharyngeal infection called halzoun or marrara syndrome.
Fasciolopsis buski|3|3|2|How is it typically acquired?|Eating raw water plants like water chestnut|Walking barefoot|Mosquito bites|Eating raw crab|The giant intestinal fluke is the largest fluke that infects humans.
Capillaria philippinensis|3|3|3|How is it acquired?|Eating raw freshwater fish|Walking barefoot|Mosquito bites|Eating raw beef|Autoinfection can cause severe diarrhea and protein-losing enteropathy.
Echinococcus multilocularis|3|3|2|Which animal is its main definitive host?|Foxes|Pigs|Cattle|Cats|Alveolar echinococcosis grows in the liver like an invasive tumor.
Sarcocystis|3|3|3|How do humans acquire intestinal infection?|Eating undercooked beef or pork|Mosquito bites|Swimming in fresh water|Walking barefoot|Humans can be definitive hosts (intestinal) or dead-end hosts (muscle cysts).
Hymenolepis diminuta|3|3|3|How is it usually acquired?|Swallowing infected insects such as grain beetles|Eating undercooked fish|Skin penetration|Mosquito bites|The rat tapeworm occasionally infects children who eat contaminated grain or cereal.
Dioctophyme renale|3|3|1|Which organ does it infect?|Kidney|Lung|Eye|Liver|The giant kidney worm can exceed half a meter long; it usually infects the right kidney of dogs.
Varicella-zoster|4|0|0|Reactivation causes which disease?|Shingles|Hand-foot-and-mouth disease|Roseola|Fifth disease|Varicella-zoster virus causes chickenpox and stays latent in dorsal root ganglia.
Rubella|4|0|2|Which congenital findings are classic?|Cataracts, deafness and PDA|Chorioretinitis, hydrocephalus and scattered calcifications|Periventricular calcifications|Notched incisors and saddle nose|Rubella virus causes German measles; congenital infection causes the "blueberry muffin" baby.
Mumps|4|0|1|Which complication is classic in postpubertal males?|Orchitis|Epididymal cysts|Prostatitis|Testicular torsion|Mumps virus causes parotitis and can cause aseptic meningitis.
Orthohepadna…|4|2|2|What is its genome?|Partially double-stranded DNA|Positive-sense RNA|Segmented double-stranded RNA|Negative-sense RNA|Hepatitis B virus (genus Orthohepadnavirus) has a partially double-stranded DNA genome and replicates through an RNA intermediate using reverse transcriptase.
Hepaci…|4|2|2|Which family does it belong to?|Flaviviridae|Hepadnaviridae|Picornaviridae|Hepeviridae|Hepatitis C virus (genus Hepacivirus) often causes chronic infection and is now curable with direct-acting antivirals.
Rota…|4|0|2|What is its genome?|Segmented double-stranded RNA|Single-stranded DNA|Positive-sense RNA|Negative-sense RNA|Rotavirus was the leading cause of severe diarrhea in young children before vaccination.
Rubeola|4|1|1|Which oral finding is pathognomonic?|Koplik spots|Forchheimer spots|Strawberry tongue|Oral hairy leukoplakia|Rubeola is the measles virus; a rare late complication is subacute sclerosing panencephalitis.
Cytomegalo…|4|1|1|What inclusion is classic on histology?|Owl's eye inclusions|Negri bodies|Councilman bodies|Donovan bodies|Cytomegalovirus is the most common congenital viral infection and a key transplant pathogen.
Papilloma…|4|1|2|Its E6 protein degrades which tumor suppressor?|p53|Rb|BRCA1|APC|Human papillomavirus types 16 and 18 cause most cervical cancers; E7 inactivates Rb.
Rhino…|4|1|2|Which property sets it apart from related enteroviruses?|It is acid-labile|It has a DNA genome|It is enveloped|It is spread by mosquitoes|Rhinovirus causes the common cold and grows best at the cooler temperatures of the nose.
Hepato…|4|2|0|How is it transmitted?|Fecal-oral route|Blood transfusion|Sexual contact only|Mosquito bites|Hepatitis A virus (genus Hepatovirus) causes acute hepatitis and never causes chronic infection. Not an anatomy term.
West Nile|4|1|1|Which animals are its main reservoir?|Birds|Bats|Rodents|Pigs|West Nile virus is spread by Culex mosquitoes and can cause encephalitis and flaccid paralysis.
Yellow…|4|1|2|Which liver histology finding is classic?|Councilman bodies|Negri bodies|Mallory bodies|Owl's eye inclusions|Yellow fever virus is spread by Aedes mosquitoes and causes jaundice and hemorrhage.
Orthopneumo…|4|2|1|Which infant illness does it commonly cause?|Bronchiolitis|Croup only|Epiglottitis|Pertussis|Respiratory syncytial virus (genus Orthopneumovirus) is the top cause of infant bronchiolitis and can now be prevented with nirsevimab or maternal vaccination.
Polio…|4|1|1|Which cells does it destroy?|Anterior horn motor neurons|Schwann cells|Cerebellar Purkinje cells|Dorsal root ganglion neurons|Poliovirus causes asymmetric flaccid paralysis without sensory loss.
SARS…|4|1|1|Which receptor does it use to enter cells?|ACE2|CD4|CD21|Sialic acid|SARS-CoV-2, the coronavirus that causes COVID-19, is a positive-sense RNA virus.
Hepe…|4|3|2|Which group is at highest risk of fulminant disease?|Pregnant women|Young children|Older men|Athletes|Hepatitis E virus (family Hepeviridae) spreads fecal-orally and is linked to undercooked pork in some regions.
Molluscum|4|1|1|What do its lesions look like?|Small umbilicated papules|Large painful vesicles|Target lesions|Silvery plaques|Molluscum contagiosum virus is a poxvirus that causes small umbilicated papules, common in children.
Delta…|4|2|1|What does it require to replicate?|Coinfection with hepatitis B|Coinfection with HIV|A mosquito vector|Coinfection with hepatitis C|Hepatitis D virus (genus Deltavirus) needs hepatitis B surface antigen for its envelope.
JC|4|2|2|Which disease does it cause in immunosuppressed patients?|Progressive multifocal leukoencephalopathy|Hemorrhagic cystitis|Kaposi sarcoma|Burkitt lymphoma|JC virus is a polyomavirus; natalizumab therapy raises PML risk.
BK|4|2|2|Which patients are classically affected?|Kidney transplant recipients|Pregnant women|Neonates|People with cystic fibrosis|BK virus is a polyomavirus that causes nephropathy and hemorrhagic cystitis.
Nipah|4|2|2|Which animals are its reservoir?|Fruit bats|Rodents|Mosquitoes|Ticks|Nipah virus causes severe encephalitis; outbreaks in Bangladesh are linked to raw date palm sap.
Hendra|4|2|2|Which domestic animal usually passes it to humans?|Horses|Dogs|Pigs|Chickens|Hendra virus comes from fruit bats in Australia and is closely related to Nipah.
Toscana|4|3|2|What transmits it?|Sand flies|Ticks|Bats|Fleas|Toscana virus is a sand fly-borne phlebovirus and a leading cause of summertime meningitis in Mediterranean countries.
Vaccinia|4|2|1|What is it famous for?|Being used as the smallpox vaccine|Causing chickenpox|Causing cold sores|Causing mononucleosis|Vaccinia virus is the live poxvirus used in smallpox vaccines.
Japanese…|4|2|2|Which animals act as amplifying hosts?|Pigs|Horses|Dogs|Cattle|Japanese encephalitis virus is a Culex-borne flavivirus in Asia, preventable by vaccination.
Rift Valley|4|2|2|Which animals are most affected?|Livestock such as sheep and cattle|Bats|Birds|Rodents|Rift Valley fever virus causes abortion storms in livestock and hemorrhagic fever in some humans.
Crimean-Congo|4|2|1|What transmits it?|Ticks|Mosquitoes|Sand flies|Fleas|Crimean-Congo hemorrhagic fever virus is spread by Hyalomma ticks and by contact with infected blood.
Sin Nombre|4|2|2|Which rodent carries it?|Deer mouse|Norway rat|House mouse|Gray squirrel|Sin Nombre virus causes hantavirus pulmonary syndrome and was identified in the 1993 Four Corners outbreak.
Eastern equine…|4|2|3|Which family does it belong to?|Togaviridae|Flaviviridae|Bunyaviridae|Rhabdoviridae|Eastern equine encephalitis virus is a mosquito-borne alphavirus with high mortality.
Metapneumo…|4|2|2|Which illness does it most resemble?|RSV-like bronchiolitis and respiratory infection|Hepatitis|Gastroenteritis|Meningitis|Human metapneumovirus belongs to the same family as RSV (Pneumoviridae).
Deltaretro…|4|3|2|Which malignancy is it linked to?|Adult T-cell leukemia/lymphoma|Burkitt lymphoma|Hairy cell leukemia|Kaposi sarcoma|Human T-lymphotropic virus type 1 (HTLV-1, genus Deltaretrovirus) causes adult T-cell leukemia/lymphoma and tropical spastic paraparesis.
Machupo|4|3|3|Which disease does it cause?|Bolivian hemorrhagic fever|Argentine hemorrhagic fever|Lassa fever|Dengue fever|Machupo virus is an arenavirus carried by rodents.
Junin|4|3|3|Which disease does it cause?|Argentine hemorrhagic fever|Bolivian hemorrhagic fever|Venezuelan equine encephalitis|Yellow fever|Junin virus is an arenavirus carried by rodents in the Argentine pampas.
Powassan|4|3|2|What transmits it?|Ticks|Mosquitoes|Sand flies|Bats|Powassan virus is a tick-borne flavivirus that can cause encephalitis in North America.
La Crosse|4|3|3|Which group does it most often cause encephalitis in?|Children|Older adults|Pregnant women|Transplant recipients|La Crosse virus is spread by the tree-hole mosquito Aedes triseriatus in the eastern United States.
Orf|4|3|2|Which animals pass it to humans?|Sheep and goats|Cats|Bats|Chickens|Orf virus is a parapoxvirus that causes nodular hand lesions in people who handle livestock.
O'nyong-nyong|4|3|3|Which disease does it closely resemble?|Chikungunya|Rabies|Hepatitis A|Measles|O'nyong-nyong virus is an African alphavirus unusual for being spread by Anopheles mosquitoes.
Oropouche|4|3|3|What mainly transmits it?|Biting midges|Ticks|Fleas|Bats|Oropouche virus is spread by Culicoides midges and expanded across the Americas in 2024.
Kyasanur Forest|4|3|3|In which country is it found?|India|Brazil|Australia|Egypt|Kyasanur Forest disease virus is a tick-borne flavivirus also called "monkey fever".
Mayaro|4|3|3|Its illness most resembles which infection?|Chikungunya|Hepatitis B|Rabies|Mumps|Mayaro virus is a South American alphavirus causing fever and prolonged joint pain.
Andes|4|3|3|What makes it unusual among hantaviruses?|It can spread from person to person|It is spread by mosquitoes|It causes skin warts|It is a DNA virus|Andes virus causes hantavirus pulmonary syndrome in South America.
Puumala|4|3|3|Which disease does it cause?|Nephropathia epidemica|Pulmonary syndrome only|Hepatitis|Encephalitis|Puumala virus is a European hantavirus carried by bank voles and causes a mild kidney syndrome.
Ross River|4|3|2|Which symptom is its hallmark?|Epidemic polyarthritis|Encephalitis|Hemorrhagic fever|Hepatitis|Ross River virus is a mosquito-borne alphavirus common in Australia.
Streptococcus pyogenes|5|0|1|Which post-infectious complication is classic?|Rheumatic fever|Reactive arthritis|Guillain-Barré syndrome|Hemolytic uremic syndrome|Group A strep causes pharyngitis and impetigo and can lead to rheumatic fever or glomerulonephritis.
Streptococcus pneumoniae|5|0|2|Which test distinguishes it from viridans streptococci?|Optochin sensitivity|Bacitracin sensitivity|Coagulase test|Catalase test|Pneumococcus is the most common cause of community-acquired pneumonia.
Clostridioides difficile|5|0|1|What is its biggest risk factor?|Recent antibiotic use|Eating raw shellfish|Contact with cats|Tick bites|C. difficile causes pseudomembranous colitis after antibiotics disrupt normal gut flora.
Mycobacterium tuberculosis|5|0|1|Which stain is classically used?|Acid-fast (Ziehl-Neelsen)|Gram stain|India ink|Giemsa|Mycolic acids in its cell wall make it acid-fast.
Clostridium botulinum|5|0|1|What does its toxin block?|Acetylcholine release|GABA release|Dopamine reuptake|Sodium channels|Botulinum toxin causes descending flaccid paralysis; infants can get it from honey.
Clostridium tetani|5|0|2|What does its toxin block?|Release of glycine and GABA from inhibitory neurons|Acetylcholine release|Acetylcholinesterase|Sodium channels|Tetanospasmin causes spastic paralysis, lockjaw and risus sardonicus.
Bacillus anthracis|5|0|2|What is its capsule made of?|Poly-D-glutamate (protein)|Polysaccharide|Mycolic acid|Lipid A|Cutaneous anthrax causes a painless black eschar.
Chlamydia trachomatis|5|0|2|Which form is infectious?|Elementary body|Reticulate body|Endospore|Cyst|An obligate intracellular bacterium and the most common bacterial STI.
Neisseria gonorrhoeae|5|0|2|Which sugar does it ferment?|Glucose only|Glucose and maltose|Lactose|Sucrose|Gonococcus causes urethritis, septic arthritis and neonatal conjunctivitis.
Vibrio cholerae|5|0|1|What kind of stool is classic?|Rice-water stool|Bloody stool|Pale fatty stool|Black tarry stool|Cholera toxin activates Gs, raising cAMP and causing massive secretory diarrhea.
Borrelia burgdorferi|5|0|0|Which rash is classic?|Erythema migrans|Malar rash|Rose spots|Petechial rash on palms|The cause of Lyme disease is spread by Ixodes ticks.
Haemophilus influenzae|5|1|2|Which growth factors does it require?|X (hemin) and V (NAD+)|Iron and cysteine|Cholesterol|Vitamin K only|Despite its name, it is a bacterium; it was once wrongly blamed for influenza.
Legionella pneumophila|5|1|2|Which culture medium does it need?|Buffered charcoal yeast extract|MacConkey agar|Thayer-Martin agar|Löwenstein-Jensen medium|Legionnaires disease spreads through aerosolized water from cooling towers and plumbing.
Shigella|5|1|2|What makes it so contagious?|A very low infectious dose|Spores that survive boiling|Airborne spread|Transmission by mosquitoes|As few as 10 to 200 organisms can cause bloody diarrhea (dysentery).
Campylobacter jejuni|5|1|1|Which neurologic complication is associated with it?|Guillain-Barré syndrome|Myasthenia gravis|Multiple sclerosis|Bell palsy|A common cause of bloody diarrhea, often from undercooked poultry.
Enterococcus faecalis|5|1|2|Which condition can it grow in that most streptococci cannot?|6.5% NaCl and bile|Pure oxygen|Boiling water|pH 2|Enterococci cause UTIs and endocarditis and are often antibiotic resistant (VRE).
Mycoplasma pneumoniae|5|1|1|What structure does it lack?|Cell wall|Ribosomes|DNA|Cell membrane|It causes "walking pneumonia" and cold agglutinins; beta-lactams do not work.
Corynebacterium diphtheriae|5|1|2|Its toxin inactivates which protein?|Elongation factor 2|Gs protein|SNARE proteins|60S ribosome|Diphtheria causes a gray pseudomembrane in the throat and myocarditis.
Mycobacterium leprae|5|1|2|Which animal is a reservoir in the United States?|Nine-banded armadillo|Raccoon|White-tailed deer|Brown rat|The cause of leprosy grows best at cool temperatures and infects skin and peripheral nerves.
Proteus mirabilis|5|1|1|Which kidney stone type does it promote?|Struvite|Calcium oxalate|Uric acid|Cystine|Urease-positive Proteus alkalinizes urine; it shows swarming motility on agar.
Streptococcus agalactiae|5|1|1|Which group is most at risk of serious infection?|Newborns|Teenagers|Athletes|Smokers|Group B strep causes neonatal sepsis and meningitis; pregnant people are screened late in pregnancy.
Bacillus cereus|5|1|1|Which food is classically linked to its emetic illness?|Reheated fried rice|Raw oysters|Undercooked chicken|Unpasteurized cheese|Its preformed emetic toxin (cereulide) causes vomiting within hours.
Staphylococcus epidermidis|5|1|2|Which infections is it known for?|Prosthetic device and catheter infections|Food poisoning|Toxic shock syndrome|Impetigo|This coagulase-negative staph forms biofilms on medical devices.
Rickettsia rickettsii|5|2|2|Where does its rash typically start?|Wrists and ankles|Trunk only|Face only|Groin|Rocky Mountain spotted fever is spread by Dermacentor ticks.
Coxiella burnetii|5|2|2|How is it usually acquired?|Inhaling dust from livestock birth products|Tick bites only|Eating raw oysters|Cat scratches|Q fever can cause pneumonia, hepatitis and culture-negative endocarditis.
Bartonella henselae|5|2|1|Which disease does it cause?|Cat scratch disease|Rat-bite fever|Lyme disease|Q fever|In immunocompromised people it can cause bacillary angiomatosis.
Leptospira interrogans|5|2|2|What is the classic source of infection?|Water contaminated with animal urine|Raw oysters|Tick bites|Unpasteurized milk|Severe leptospirosis (Weil disease) causes jaundice, kidney injury and hemorrhage.
Gardnerella vaginalis|5|2|1|Which microscopic finding is classic?|Clue cells|Motile trichomonads|Pseudohyphae|Gram-negative diplococci|It is associated with bacterial vaginosis and a fishy odor.
Nocardia|5|2|2|Which treatment is classically used?|TMP-SMX|Penicillin|Vancomycin|Metronidazole|Nocardia is weakly acid-fast and branching; it can cause lung and brain abscesses.
Ehrlichia chaffeensis|5|2|3|Where are its morulae found?|Monocytes|Neutrophils|Red blood cells|Platelets|Human monocytic ehrlichiosis is spread by the lone star tick.
Pasteurella multocida|5|2|1|Which injury is classically linked to it?|Cat or dog bites|Rose thorn punctures|Human bites|Fish tank cleaning|It causes rapidly developing cellulitis after animal bites.
Serratia marcescens|5|2|2|What color pigment can it produce?|Red|Blue-green|Golden yellow|Black|Serratia is a hospital-acquired Gram-negative rod that makes the red pigment prodigiosin.
Clostridium perfringens|5|2|2|Which toxin causes gas gangrene?|Alpha toxin (lecithinase)|Shiga toxin|Exfoliative toxin|Edema factor|It also causes a common, usually mild form of food poisoning.
Vibrio vulnificus|5|2|2|Which patients are at highest risk of severe infection?|People with liver disease or hemochromatosis|Children with asthma|Pregnant women only|Athletes|Raw oysters or seawater wounds can lead to rapidly fatal sepsis.
Cutibacterium acnes|5|2|2|Which orthopedic infection is it classically linked to?|Shoulder prosthetic joint infection|Septic hip in infants|Vertebral osteomyelitis from IV drug use|Diabetic foot osteomyelitis|A skin anaerobe best known for its role in acne.
Brucella|5|2|1|How is it commonly acquired?|Unpasteurized dairy products|Tick bites|Cat scratches|Contaminated sushi|Brucellosis causes undulating fevers and is common where livestock are not vaccinated.
Tropheryma whipplei|5|3|2|Which biopsy finding is classic?|PAS-positive foamy macrophages|Sulfur granules|Owl's eye inclusions|Caseating granulomas|Whipple disease causes malabsorption, arthralgia and sometimes neurologic symptoms.
Klebsiella granulomatis|5|3|3|What are its classic intracellular inclusions called?|Donovan bodies|Negri bodies|Councilman bodies|Michaelis-Gutmann bodies|Granuloma inguinale causes painless, beefy-red genital ulcers.
Eikenella corrodens|5|3|2|Which wound is it classically associated with?|Human bites|Cat bites|Rose thorns|Fish tank injuries|A HACEK organism often found in clenched-fist injuries.
Capnocytophaga canimorsus|5|3|2|Which patients are at highest risk of sepsis after a dog bite?|Asplenic patients|Pregnant women|Children with asthma|People with hypothyroidism|Its name means "dog bite" in Latin.
Streptobacillus moniliformis|5|3|1|Which disease does it cause?|Rat-bite fever|Cat scratch disease|Q fever|Tularemia|It causes fever, rash and migratory arthritis after rodent exposure.
Anaplasma phagocytophilum|5|3|3|Where are its morulae found?|Neutrophils|Monocytes|Red blood cells|Lymphocytes|Human granulocytic anaplasmosis is spread by Ixodes ticks, like Lyme disease.
Haemophilus ducreyi|5|3|2|Which genital ulcer does it cause?|Painful chancroid|Painless chancre|Painless beefy-red ulcer|Grouped vesicles|Chancroid causes painful ulcers with tender inguinal lymphadenopathy.
Mycobacterium marinum|5|3|2|Which activity is classically linked to infection?|Cleaning fish tanks|Gardening with roses|Handling rabbits|Caving|It causes "fish tank granuloma," nodules that can spread along lymphatics.
Kingella kingae|5|3|2|Which infection is it known for in young children?|Septic arthritis and osteomyelitis|Otitis media|Impetigo|Urinary tract infections|A HACEK organism that colonizes the throats of toddlers.
Stenotrophomonas maltophilia|5|3|3|Which antibiotic class is it intrinsically resistant to?|Carbapenems|Sulfonamides|Tetracyclines|Fluoroquinolones|An opportunistic Gram-negative rod usually treated with TMP-SMX.
Burkholderia pseudomallei|5|3|2|Which disease does it cause?|Melioidosis|Glanders|Tularemia|Brucellosis|Found in soil and water in Southeast Asia and northern Australia.
Orientia tsutsugamushi|5|3|2|What transmits it?|Chiggers (mite larvae)|Fleas|Ticks|Lice|Scrub typhus often causes an eschar at the bite site.
Erysipelothrix rhusiopathiae|5|3|3|Which workers are classically infected?|Fish, meat and poultry handlers|Office workers|Miners|Pilots|It causes erysipeloid, a violet skin infection of the hands.
Trichophyton tonsurans|1|2|2|Which infection is it the leading US cause of?|Tinea capitis|Tinea versicolor|Tinea nigra|Onychomycosis only|Trichophyton tonsurans is an anthropophilic dermatophyte that causes most scalp ringworm in US children.
Spinosaurus|6|0|1|What distinctive structure ran along its back?|A tall sail of elongated spines|Rows of bony plates|A tail club|A dome of thick bone|Spinosaurus had crocodile-like jaws and probably spent much of its time hunting fish in water.
Brachiosaurus|6|0|1|What was unusual about its legs?|Its front legs were longer than its hind legs|It had no front legs|Its legs ended in hooves|It walked only on two legs|This giant Late Jurassic sauropod held its neck high like a giraffe.
Allosaurus|6|0|2|In which period did it live?|Late Jurassic|Late Triassic|Late Cretaceous|Paleogene|Allosaurus was a top predator of the Morrison Formation, millions of years before Tyrannosaurus.
Pachycephalosaurus|6|1|1|What was its most distinctive feature?|A thick, domed skull|A long sail|Three facial horns|Huge hand claws|Its domed skull, up to 25 cm thick, may have been used in head-butting or display.
Parasaurolophus|6|1|1|What distinctive feature did its head have?|A long, hollow tubular crest|Three horns|A thick bony dome|A frill of spikes|This duck-billed hadrosaur may have used its crest to make resonant calls.
Dilophosaurus|6|1|1|What is notable about its skull?|A pair of thin crests on top|A single nose horn|A thick bony dome|A frill with spikes|Dilophosaurus was an Early Jurassic predator; there is no evidence it spat venom or had a neck frill.
Carnotaurus|6|1|1|What distinctive features did its head have?|Two horns above the eyes|A tall tubular crest|A beak like a parrot|A frill of spikes|Carnotaurus, "meat-eating bull," had remarkably tiny, stubby forearms.
Compsognathus|6|1|1|What was it known for?|Its very small size|Its enormous neck|Its armor plating|Its gigantic claws|Compsognathus was about the size of a turkey and hunted small lizards.
Therizinosaurus|6|2|2|What made it so distinctive?|Enormous claws on its hands|A tail club|A tall back sail|A long tubular crest|Despite claws that may have exceeded half a meter, it was likely a plant eater.
Maiasaura|6|2|2|What does its name mean?|Good mother lizard|Terrible claw|Thunder lizard|Roof lizard|Nesting grounds of this hadrosaur suggest that parents cared for their young.
Kosmoceratops|6|2|2|What decorated its head?|About 15 horns and hornlets|A single tall spike|Long feathers|A hollow tubular crest|Discovered in Utah in 2010, this ceratopsian is often called the most ornate-headed dinosaur known.
Dreadnoughtus|6|2|2|What kind of dinosaur was it?|A giant long-necked sauropod|A small feathered raptor|An armored ankylosaur|A duck-billed hadrosaur|Found in Argentina, it is one of the most complete giant sauropods known. Its name means "fears nothing."
Hypsilophodon|6|2|2|What kind of dinosaur was it?|A small, fast-running plant eater|A giant predator|A long-necked sauropod|A heavily armored dinosaur|An Early Cretaceous ornithopod from England's Isle of Wight, once wrongly imagined as a tree climber.
Utahraptor|6|2|2|What is notable about its size?|It was the largest known dromaeosaurid (raptor)|It was the smallest dinosaur ever found|It was the largest sauropod|It was the only flying dinosaur|Utahraptor could reach about 6 meters long and bore a large sickle claw on each foot.
Troodon|6|2|3|What feature is it known for?|A large brain relative to its body size|A tail club|Three horns|A sail on its back|This small Late Cretaceous troodontid had large forward-facing eyes.
Herrerasaurus|6|3|2|During which period did it live?|Late Triassic|Late Jurassic|Early Cretaceous|Late Cretaceous|Herrerasaurus of Argentina is one of the earliest known dinosaurs.
Eoraptor|6|3|2|What is significant about it?|It is one of the earliest known dinosaurs|It was the largest dinosaur|It was a flying reptile|It survived the mass extinction|This small Triassic dinosaur from Argentina lived about 230 million years ago.
Minmi|6|3|2|Which group did it belong to?|Ankylosaurs (armored dinosaurs)|Theropods|Sauropods|Ceratopsians|An armored dinosaur from Australia with one of the shortest dinosaur names.
Zuul|6|3|2|Where does its name come from?|A monster in the movie Ghostbusters|A Norse god|A Mongolian king|The sound of its tail strike|Zuul crurivastator, the "destroyer of shins," was an ankylosaurid with a spiked tail club.
Suchomimus|6|3|2|What does its name mean?|Crocodile mimic|Bird mimic|Egg thief|Terrible claw|A long-snouted spinosaurid from Niger that likely hunted fish.
Yutyrannus|6|3|2|What is remarkable about it?|It was a large tyrannosaur relative with feathers|It was the smallest dinosaur|It could fly|It lived in the ocean|From China, it is the largest known dinosaur with direct evidence of feathers.
Euoplocephalus|6|3|2|Which group did it belong to?|Ankylosaurs|Sauropods|Ceratopsians|Theropods|A heavily armored dinosaur with a bony tail club, even with armored eyelids.
Wingardium Leviosa|7|0|0|What does the spell do?|Levitates an object|Unlocks a door|Repairs glass|Creates fire|The Levitation Charm, famously pronounced "Levi-O-sa, not Levio-SA."
Stupefy|7|0|0|What does the spell do?|Stuns the target|Disarms the target|Makes the target dance|Turns the target into stone|The Stunning Spell knocks a target unconscious.
Avada Kedavra|7|0|0|What does the curse do?|Kills the target|Binds the target|Tickles the target|Erases memory|The Killing Curse is one of the three Unforgivable Curses.
Incendio|7|0|1|What does the spell do?|Produces fire|Produces water|Produces light|Produces a shield|A fire-making charm.
Reparo|7|1|0|What does the spell do?|Repairs broken objects|Unlocks doors|Silences a target|Cleans a mess|The Mending Charm fixes broken objects like glasses.
Engorgio|7|1|1|What does the spell do?|Makes the target grow larger|Makes the target shrink|Makes the target invisible|Makes the target float|The Engorgement Charm; its counter is Reducio.
Nox|7|1|1|What does the spell do?|Extinguishes wand light|Creates a fog|Locks a door|Stuns the target|Nox is the counter-charm to Lumos.
Finite Incantatem|7|1|2|What does the spell do?|Ends the effects of other spells|Summons a broom|Repairs a wand|Freezes time|A general counter-spell that stops ongoing spell effects.
Crucio|7|1|1|What does the curse do?|Causes intense pain|Controls the victim's actions|Kills the victim|Turns the victim invisible|The Cruciatus Curse is one of the three Unforgivable Curses.
Sectumsempra|7|2|2|Who invented it?|Severus Snape|Albus Dumbledore|Gilderoy Lockhart|Hermione Granger|It causes deep slashing wounds; Snape created it as the Half-Blood Prince.
Levicorpus|7|2|2|What does the spell do?|Hoists the target upside down by the ankle|Makes the target levitate a book|Turns the target into a ferret|Makes the target sneeze|Its counter-jinx is Liberacorpus.
Morsmordre|7|2|2|What does the spell conjure?|The Dark Mark|A Patronus|A snake|A flock of birds|The Dark Mark is a skull with a snake emerging from its mouth.
Prior Incantato|7|2|3|What does the spell reveal?|The last spell a wand performed|Hidden doors|A person's true name|The location of a Horcrux|The Reverse Spell Effect shows an echo of a wand's most recent spells.
Rennervate|7|2|2|What does the spell do?|Revives a stunned person|Restores lost memories|Regrows bones|Turns a person invisible|Rennervate is the counter to the Stunning Spell.
Confundo|7|2|1|What does the spell do?|Confuses the target|Silences the target|Blinds the target|Shrinks the target|The Confundus Charm makes the target befuddled and forgetful.
Tarantallegra|7|2|2|What does the spell do?|Forces the target's legs to dance|Summons spiders|Makes the target sing|Makes the target glow|Draco Malfoy cast it on Harry in the Dueling Club.
Serpensortia|7|3|1|What does the spell conjure?|A snake|A raven|A cloud of bats|A swarm of bees|Draco Malfoy conjured a snake with it during the Dueling Club, revealing Harry as a Parselmouth.
Anapneo|7|3|2|What does the spell do?|Clears a blocked airway|Heals broken bones|Stops bleeding|Restores eyesight|Slughorn used it on a choking student. It sounds like it belongs in an ICU.
Ferula|7|3|2|What does the spell do?|Conjures a bandage and splint|Turns a stick into a snake|Creates a rope|Unlocks a door|Lupin used it to splint Ron's broken leg.
Langlock|7|3|3|What does the spell do?|Glues the target's tongue to the roof of their mouth|Makes the target speak only in rhymes|Causes uncontrollable laughter|Swells the target's tongue|Another spell invented by the Half-Blood Prince.
Homenum Revelio|7|3|2|What does the spell do?|Reveals human presence nearby|Reveals hidden writing|Reveals a person's patronus|Reveals the future|Hermione used it to check whether anyone was hiding nearby.
Scourgify|7|3|2|What does the spell do?|Cleans things|Makes things dirty|Causes boils|Removes bones|The Scouring Charm removes dirt and grime.
Furnunculus|7|3|2|What does the jinx cause?|Boils|Hiccups|Hair loss|Sneezing|A jinx that causes boils to erupt on the skin. Medical-sounding, but not a medical term.
Colloportus|7|3|2|What does the spell do?|Magically locks a door|Unlocks a door|Opens a window|Creates a doorway|Colloportus seals a door shut; Alohomora is its opposite.
Pikachu|8|0|0|What type is it?|Electric|Fire|Normal|Fairy|Pikachu evolves into Raichu with a Thunder Stone.
Snorlax|8|0|1|What type is it?|Normal|Ground|Fighting|Psychic|Snorlax is famous for sleeping in the road and blocking travelers' paths.
Jigglypuff|8|0|1|What are its current types?|Normal / Fairy|Normal only|Fairy / Psychic|Normal / Flying|Jigglypuff sings a lullaby to put opponents to sleep. It was Normal type only before Generation 6.
Gyarados|8|0|1|Which Pokémon evolves into it?|Magikarp|Feebas|Horsea|Goldeen|Gyarados is Water / Flying despite looking like a sea serpent dragon.
Mewtwo|8|1|1|How was it created?|Genetic engineering based on Mew|Found in a meteor|Hatched from a fossil|Born from a volcano|Mewtwo is a Psychic-type Pokémon created by scientists.
Dragonite|8|1|1|What are its types?|Dragon / Flying|Dragon / Water|Dragon / Normal|Flying / Water|Dragonite evolves from Dragonair.
Tentacruel|8|1|1|What are its types?|Water / Poison|Water / Psychic|Poison / Ghost|Water / Ice|A jellyfish Pokémon that evolves from Tentacool.
Exeggutor|8|1|2|What are the types of its original form?|Grass / Psychic|Grass / Dragon|Grass / Poison|Psychic / Normal|The Alolan form is Grass / Dragon with a very long neck.
Porygon|8|1|1|What is special about it?|It is a man-made digital Pokémon|It is a fossil Pokémon|It is a legendary bird|It was born from a meteor|Porygon is Normal type and can travel through cyberspace.
Scizor|8|2|2|What are its types?|Bug / Steel|Bug / Flying|Steel / Fighting|Bug / Fire|Scizor evolves from Scyther when traded holding a Metal Coat.
Gardevoir|8|2|2|What are its current types?|Psychic / Fairy|Psychic only|Fairy / Ghost|Psychic / Fighting|Gardevoir evolves from Kirlia and gained the Fairy type in Generation 6.
Lucario|8|2|1|What are its types?|Fighting / Steel|Fighting / Psychic|Steel / Dark|Fighting only|Lucario evolves from Riolu and can sense aura.
Garchomp|8|2|2|What are its types?|Dragon / Ground|Dragon / Flying|Ground / Steel|Dragon / Dark|A pseudo-legendary that evolves from Gabite.
Toxapex|8|2|2|What are its types?|Poison / Water|Poison / Rock|Water / Ice|Poison / Psychic|It sounds like a medication, but Toxapex is a spiky starfish Pokémon that evolves from Mareanie.
Sableye|8|2|2|What are its types?|Dark / Ghost|Ghost / Rock|Dark / Poison|Ghost / Fairy|Sableye has gemstone eyes and lives in dark caves.
Reuniclus|8|3|2|Which Pokémon evolves into it?|Duosion|Solosis|Gothita|Kirlia|Reuniclus is a Psychic type resembling a dividing cell; its line starts with Solosis.
Cofagrigus|8|3|2|What type is it?|Ghost|Dark|Steel|Psychic|A coffin-like Pokémon that evolves from Yamask.
Ferrothorn|8|3|2|What are its types?|Grass / Steel|Steel / Rock|Grass / Poison|Bug / Steel|A spiky iron pod Pokémon that evolves from Ferroseed.
Klefki|8|3|2|What does it famously collect?|Keys|Coins|Stones|Feathers|Klefki is a Steel / Fairy Pokémon that looks like a key ring.
Galvantula|8|3|2|What are its types?|Bug / Electric|Bug / Poison|Electric / Dark|Bug / Steel|An electric spider Pokémon that evolves from Joltik.
Spiritomb|8|3|2|What are its types?|Ghost / Dark|Ghost / Rock|Dark / Psychic|Ghost / Poison|It is said to be formed from 108 spirits bound to an Odd Keystone.
Prometheus|9|0|1|What did he give to humanity?|Fire|Writing|Wine|The plow|As punishment, Zeus chained him to a rock where an eagle ate his liver every day, and it regrew each night.
Pegasus|9|0|1|From whose blood did he spring?|Medusa|Cerberus|Typhon|Echidna|Pegasus is the winged horse of Greek myth, later tamed by Bellerophon.
Minotaur|9|0|1|Who killed it?|Theseus|Perseus|Heracles|Jason|The half-man, half-bull creature lived in the Labyrinth of Crete.
Icarus|9|0|0|What led to his fall?|Flying too close to the sun|Angering Poseidon|Looking back at the underworld|Stealing fire|His wax wings melted when he ignored his father Daedalus's warning.
Sisyphus|9|1|0|What was his eternal punishment?|Rolling a boulder uphill forever|Being chained to a rock|Standing in water he could never drink|Holding up the sky|The boulder always rolled back down just before reaching the top.
Loki|9|1|1|Which mythology does he belong to?|Norse|Greek|Egyptian|Roman|Loki is a shapeshifting trickster and the father of Fenrir, Jormungandr and Hel.
Asclepius|9|1|1|What is he the god of?|Medicine|War|The sea|Wine|His rod with a single serpent remains a symbol of medicine.
Morpheus|9|1|2|Which drug is named after him?|Morphine|Atropine|Nicotine|Caffeine|Morpheus is the Greek god of dreams; Hypnos is the god of sleep.
Narcissus|9|1|1|What happened to him?|He fell in love with his own reflection|He was turned into a spider|He flew too close to the sun|He was swallowed by a whale|He wasted away by a pool and became the flower that bears his name.
Sleipnir|9|2|1|What makes this horse unusual?|It has eight legs|It has wings|It has a human head|It breathes fire|Sleipnir is Odin's horse in Norse mythology, the offspring of Loki.
Thoth|9|2|2|Which animal head is he usually shown with?|Ibis|Jackal|Falcon|Crocodile|The Egyptian god of writing, wisdom and the moon.
Sekhmet|9|2|2|Which animal form does she take?|Lioness|Cat|Cow|Cobra|The Egyptian goddess of war and plague was also linked to healing.
Ammit|9|2|2|What did she do in the Egyptian afterlife?|Devoured the hearts of the unworthy|Ferried souls across a river|Guarded the gates of the sun|Weighed the feather of truth|Part crocodile, part lion and part hippopotamus.
Tantalus|9|2|1|What was his punishment?|Standing in water with fruit always just out of reach|Rolling a boulder uphill|Being chained to a rock|Being turned into a tree|The word "tantalize" comes from his name.
Scylla|9|2|2|Which hazard sat across the strait from her?|Charybdis|The Sirens|The Cyclops|Hydra|Scylla was a many-headed monster that snatched sailors from passing ships.
Tyr|9|2|2|What did he lose to Fenrir?|His hand|His eye|His hammer|His horse|The Norse god of war and justice placed his hand in Fenrir's mouth as a pledge.
Atropos|9|3|2|What was her role among the Fates?|Cutting the thread of life|Spinning the thread of life|Measuring the thread of life|Weaving destiny into tapestry|The plant Atropa belladonna and the drug atropine are named after her. A sneaky one.
Panacea|9|3|2|What did she personify?|A universal remedy|War|The harvest|The sea|A daughter of Asclepius whose name now means a cure-all.
Hygieia|9|3|2|Which English word comes from her name?|Hygiene|Hypnosis|Hysteria|Hydration|The Greek goddess of health and cleanliness and a daughter of Asclepius.
Mnemosyne|9|3|2|What did she personify?|Memory|Night|Victory|Justice|The Titaness of memory and mother of the nine Muses.
Ratatoskr|9|3|2|What kind of creature is it?|A squirrel|A serpent|An eagle|A wolf|This Norse squirrel runs up and down Yggdrasil carrying insults between an eagle and a dragon.
`;
const ALT = `
Metformin|2|Which serious but rare adverse effect is classic?|Lactic acidosis|Hypoglycemia as monotherapy|Hyperkalemia|Pancreatitis
Ibuprofen|1|Which organ is particularly at risk with chronic high-dose use?|Kidneys|Thyroid|Pancreas|Spleen
Amoxicillin|2|Giving it during infectious mononucleosis classically causes what?|A diffuse maculopapular rash|Hemolytic anemia|Hepatitis|Tendon rupture
Lisinopril|1|Which side effect is caused by increased bradykinin?|Dry cough|Ankle edema|Gingival hyperplasia|Ototoxicity
Ondansetron|2|Which ECG change is a known risk?|QT prolongation|Delta waves|ST elevation|Peaked T waves
Allopurinol|2|Which drug requires a dose reduction when combined with it?|Azathioprine|Lisinopril|Metformin|Atorvastatin
Clopidogrel|3|Patients with poor function of which enzyme get less benefit?|CYP2C19|CYP3A4|CYP2D6|Thiopurine methyltransferase
Diltiazem|2|Which arrhythmia is it commonly used to rate-control?|Atrial fibrillation|Ventricular fibrillation|Torsades de pointes|Complete heart block
Ezetimibe|2|Which lipid does it primarily lower?|LDL cholesterol|HDL cholesterol|Lipoprotein(a)|Triglycerides only
Tacrolimus|2|Which organ toxicity is most characteristic?|Nephrotoxicity|Pulmonary fibrosis|Ototoxicity|Cardiotoxicity
Azathioprine|3|Which enzyme should be tested before starting it?|Thiopurine methyltransferase (TPMT)|G6PD|Dihydropyrimidine dehydrogenase|Pseudocholinesterase
Terlipressin|3|Which complication of cirrhosis is it used to treat?|Hepatorenal syndrome|Hepatic encephalopathy|Spontaneous bacterial peritonitis|Hepatopulmonary syndrome
Plerixafor|3|It is used to collect which cells for transplant?|Hematopoietic stem cells|Pancreatic islet cells|Hepatocytes|Corneal endothelial cells
Eptifibatide|2|In which setting is it typically used?|Percutaneous coronary intervention|Ischemic stroke prevention at home|Deep vein thrombosis treatment|Atrial fibrillation stroke prevention
Riociguat|3|Which drug class must not be combined with it because of hypotension?|PDE-5 inhibitors|Beta blockers|Statins|Loop diuretics
Anakinra|3|Which autoinflammatory disorders is it known for treating?|Periodic fever syndromes such as CAPS|Type 1 diabetes|Multiple sclerosis|Psoriasis only
Candida|1|Which infection is it famous for in the mouth?|Thrush|Ringworm|Valley fever|Tinea nigra
Penicillium|2|Who discovered penicillin from it in 1928?|Alexander Fleming|Louis Pasteur|Robert Koch|Joseph Lister
Aspergillus|2|Which lung condition causes a "fungus ball" in an old cavity?|Aspergilloma|Pneumocystis pneumonia|Coccidioidal pneumonia|Histoplasmoma
Pneumocystis jirovecii|1|Which drug is first-line for treatment and prophylaxis?|TMP-SMX|Fluconazole|Amphotericin B|Caspofungin
Histoplasma|2|Where does it reside inside the body?|Inside macrophages|Inside red blood cells|Inside neurons|Inside platelets
Cryptococcus|1|Which stain classically highlights its capsule in CSF?|India ink|Ziehl-Neelsen|Gram stain|Prussian blue
Coccidioides|1|Which region is it classically associated with?|Southwestern United States|Ohio and Mississippi River valleys|New England|Pacific Islands
Blastomyces|2|Which regions of the United States are endemic for it?|Great Lakes and Ohio and Mississippi River valleys|Southwestern deserts|Pacific Northwest only|Florida only
Rhizopus|1|Which patients are classically at risk?|Those with diabetic ketoacidosis|Those with hypothyroidism|Those with gout|Those with asthma only
Sporothrix|2|How do its lesions classically spread?|Along lymphatic channels|Through the bloodstream to the brain|By forming hydatid cysts|Through the bile ducts
Trichophyton|2|Which test shows hyphae in skin scrapings?|KOH preparation|India ink|Acid-fast stain|Gram stain
Microsporum|2|Which lamp can make infected hair fluoresce?|Wood's lamp|Slit lamp|Heat lamp|Sodium lamp
Malassezia furfur|1|Which skin condition does it cause?|Tinea versicolor|Tinea pedis|Impetigo|Psoriasis
Talaromyces marneffei|2|In which patients is disseminated disease classically seen?|People with advanced HIV in Southeast Asia|Healthy children in Europe|People with gout|Pregnant women in North America
Scedosporium|3|Which feature makes it difficult to treat?|Resistance to many antifungals, including amphotericin B|It is a virus|It forms endospores|It only lives inside cells
Epidermophyton|2|Which infection does it commonly cause?|Tinea cruris (jock itch)|Tinea capitis|White piedra|Thrush
Humerus|2|A midshaft fracture puts which nerve at risk?|Radial|Axillary|Musculocutaneous|Ulnar
Patella|1|Which tendon holds it in place below?|Patellar ligament|Achilles tendon|Iliotibial band|Hamstring tendon
Deltoid|1|What is its main action?|Arm abduction|Elbow flexion|Wrist extension|Hip flexion
Scapula|1|Which process forms the tip of the shoulder?|Acromion|Coracoid process|Olecranon|Styloid process
Sartorius|1|What is it famous for?|Being the longest muscle in the body|Being the strongest muscle|Being the smallest muscle|Having no blood supply
Masseter|1|What is its main action?|Elevating the jaw|Opening the mouth|Moving the tongue|Wrinkling the forehead
Brachialis|2|Which nerve mainly innervates it?|Musculocutaneous|Ulnar|Median|Axillary
Piriformis|1|Compression of the sciatic nerve by it is called what?|Piriformis syndrome|Saturday night palsy|Meralgia paresthetica|Cubital tunnel syndrome
Genioglossus|2|If its nerve is injured on one side, where does the tongue point?|Toward the injured side|Away from the injured side|Straight up|It cannot protrude at all
Popliteus|3|Which nerve innervates it?|Tibial|Common fibular|Femoral|Obturator
Infraspinatus|2|Which nerve innervates it?|Suprascapular|Axillary|Subscapular|Thoracodorsal
Semitendinosus|2|Which nerve innervates it?|Tibial portion of the sciatic|Femoral|Obturator|Common fibular
Anconeus|3|Which nerve innervates it?|Radial|Ulnar|Median|Musculocutaneous
Omohyoid|3|How many bellies does it have?|Two|One|Three|Four
Obturator internus|3|What is its main action?|Lateral rotation of the hip|Knee extension|Hip flexion|Ankle plantarflexion
Stylohyoid|2|What does it do during swallowing?|Elevates and retracts the hyoid|Depresses the mandible|Closes the eyelid|Tenses the eardrum
Giardia lamblia|2|What do its cysts and trophozoites look like?|Pear-shaped trophozoites with two nuclei|Flask-shaped ulcers|Banana-shaped gametocytes|Spherules with endospores
Plasmodium|2|Which species causes the most severe malaria?|Plasmodium falciparum|Plasmodium vivax|Plasmodium ovale|Plasmodium malariae
Taenia solium|1|How is the adult tapeworm acquired?|Eating undercooked pork|Eating undercooked beef|Drinking water with copepods|Walking barefoot
Entamoeba histolytica|2|Which finding is classic in colon biopsies?|Flask-shaped ulcers|Owl's eye inclusions|Pseudomembranes|Crypt abscesses with granulomas
Toxoplasma gondii|2|Which brain finding is classic in AIDS?|Multiple ring-enhancing lesions|Periventricular calcifications only|A single cyst with a scolex|Diffuse white matter loss
Cryptosporidium|1|Which patients get severe chronic diarrhea from it?|People with AIDS|Healthy athletes|Pregnant women only|Smokers
Trichomonas vaginalis|2|Which cervical finding is classic?|Strawberry cervix|Clue cells|Cervical motion tenderness only|A painless chancre
Enterobius vermicularis|1|Which test is used to diagnose it?|Tape test|Stool culture|Blood smear|Urine dipstick
Strongyloides|3|Which treatment can trigger hyperinfection syndrome?|Corticosteroids|Iron supplements|Antihistamines|Vitamin D
Echinococcus granulosus|2|Which animal is its definitive host?|Dogs|Cats|Pigs|Cattle
Schistosoma haematobium|1|Which symptom is classic?|Blood in the urine|Bloody sputum|Rice-water stools|Nocturnal perianal itching
Babesia|2|Which blood smear finding is classic?|Maltese cross tetrads|Banana-shaped gametocytes|Schüffner dots|Howell-Jolly bodies
Wuchereria bancrofti|1|What transmits it?|Mosquitoes|Blackflies|Sand flies|Tsetse flies
Onchocerca volvulus|1|Which disease does it cause?|River blindness|Sleeping sickness|Elephantiasis|Chagas disease
Cyclospora cayetanensis|2|Which foods have caused outbreaks?|Imported fresh produce such as berries|Undercooked pork|Raw oysters|Unpasteurized milk
Dracunculus medinensis|1|What is notable about its eradication status?|It is close to being eradicated|It was eradicated in 1980|It is spreading rapidly in Europe|It has no known cases ever
Influenza|1|Which antiviral targets its neuraminidase?|Oseltamivir|Acyclovir|Ribavirin|Tenofovir
Ebola|1|Which family does it belong to?|Filoviridae|Arenaviridae|Flaviviridae|Herpesviridae
Herpes simplex|2|Which brain lobe does HSV encephalitis classically affect?|Temporal|Occipital|Frontal|Cerebellum
Rabies|1|Which animal is the most common source in the United States?|Bats|Cats|Horses|Cattle
Coxsackie|2|Which heart condition can group B cause?|Myocarditis|Aortic stenosis|Endocarditis|Rheumatic heart disease
Adeno…|2|Which eye infection does it commonly cause?|Conjunctivitis|Retinitis|Optic neuritis|Uveitis
Epstein-Barr|1|Which disease is it best known for causing?|Infectious mononucleosis|Shingles|Hand-foot-and-mouth disease|Fifth disease
Norwalk|1|Where do outbreaks classically happen?|Cruise ships|Hospitals only|Deserts|High-altitude camps
Parvo… B19|1|What childhood rash does it cause?|Slapped cheek rash (fifth disease)|Koplik spots|Roseola|Hand-foot-and-mouth rash
Zika|2|Which birth defect is it linked to?|Microcephaly|Spina bifida|Cleft palate|Clubfoot
Marburg|2|What is its natural reservoir?|Fruit bats|Mosquitoes|Ticks|Rodents
Dengue|2|Why is a second infection with a different serotype dangerous?|Antibody-dependent enhancement|Antigenic shift|Latency in neurons|It becomes airborne
Variola|2|What made smallpox eradication possible?|It had no animal reservoir|It had no vaccine|It only infected children|It never caused symptoms
Chikungunya|2|What transmits it?|Aedes mosquitoes|Ticks|Sand flies|Fleas
Hantaan|2|Which syndrome does it cause?|Hemorrhagic fever with renal syndrome|Pulmonary syndrome only|Encephalitis|Hepatitis
Lassa|2|Which complication is common in survivors?|Hearing loss|Blindness|Paralysis|Infertility
Staphylococcus aureus|1|Which antibiotic-resistant strain is a major concern?|MRSA|VRE|CRE|ESBL E. coli
Escherichia coli|1|What is the most common infection it causes?|Urinary tract infection|Pneumonia|Meningitis in adults|Endocarditis
Salmonella|2|Which animals are classic sources of infection for children?|Reptiles such as turtles|Cats|Dogs|Hamsters only
Helicobacter pylori|1|Which condition is it strongly linked to?|Peptic ulcer disease|Gallstones|Appendicitis|Celiac disease
Neisseria meningitidis|1|Which skin finding is classic in meningococcemia?|Petechial or purpuric rash|Erythema migrans|Target lesions|Rose spots
Klebsiella pneumoniae|2|What sputum appearance is classic?|Currant jelly sputum|Rusty sputum|Pink frothy sputum|Green sputum only
Treponema pallidum|1|Which lesion marks primary syphilis?|Painless chancre|Painful ulcer|Erythema migrans|Target lesion
Pseudomonas aeruginosa|1|Which smell is classic?|Grape-like|Fishy|Rotten eggs|Musty
Yersinia pestis|1|Which disease does it cause?|Plague|Tularemia|Brucellosis|Anthrax
Bacteroides fragilis|2|Which antibiotic is classically used against it?|Metronidazole|Vancomycin|Doxycycline|Azithromycin
Bordetella pertussis|1|Which symptom is classic?|Whooping cough|Rice-water stools|Lockjaw|Bloody diarrhea
Listeria monocytogenes|1|Which foods are classically linked to it?|Deli meats and soft cheeses|Fried rice|Raw oysters|Home-canned vegetables
Burkholderia cepacia|3|Which outcome makes infection so concerning in cystic fibrosis?|It can cause rapid, fatal lung decline|It is easily cured with penicillin|It causes only mild colds|It only infects the skin
Moraxella catarrhalis|2|What Gram stain appearance does it have?|Gram-negative diplococci|Gram-positive rods|Gram-positive cocci in clusters|Spirochetes
Actinomyces israelii|2|Which treatment is used?|Penicillin|TMP-SMX|Fluconazole|Metronidazole
Francisella tularensis|2|Which disease does it cause?|Tularemia|Brucellosis|Q fever|Plague
Stegosaurus|1|In which period did it live?|Late Jurassic|Late Cretaceous|Triassic|Paleogene
Triceratops|1|In which period did it live?|Late Cretaceous|Late Jurassic|Triassic|Permian
Velociraptor|2|How big was it in reality?|About the size of a turkey|About the size of a horse|About the size of a bus|About the size of a mouse
Tyrannosaurus rex|1|In which period did it live?|Late Cretaceous|Late Jurassic|Triassic|Early Jurassic
Iguanodon|2|Why is it historically important?|It was one of the first dinosaurs ever named|It was the largest dinosaur|It was the first dinosaur egg found|It was a flying reptile
Oviraptor|2|What does its name mean?|Egg thief|Bird mimic|Terrible claw|Swift thief
Diplodocus|2|What was distinctive about its tail?|It was extremely long and whip-like|It ended in a club|It had four spikes|It was very short
Ankylosaurus|1|What covered its body?|Bony armor plates|Feathers only|A sail|Scales only with no armor
Baryonyx|2|What does its name mean?|Heavy claw|Swift thief|Thunder lizard|Fish lizard
Microraptor|2|What was unusual about its size?|It was crow-sized|It was elephant-sized|It was the largest predator|It was the size of a bus
Coelophysis|2|What was its diet?|Meat|Plants|Fish only|Seeds
Gallimimus|2|What does its name mean?|Chicken mimic|Terrible claw|Three horns|Roof lizard
Deinonychus|2|What does its name mean?|Terrible claw|Heavy claw|Swift thief|Egg thief
Ornithomimus|2|What was likely its main mode of movement?|Fast running|Swimming|Gliding|Burrowing
Protoceratops|2|Which famous fossil shows it locked in combat?|The Fighting Dinosaurs with Velociraptor|The Dueling Dinosaurs with T. rex|The Sue skeleton|The Archaeopteryx slab
Archaeopteryx|2|In which country were its fossils found?|Germany|China|Argentina|United States
Lumos|1|What is its counter-spell?|Nox|Finite|Reparo|Accio
Accio|2|What did Harry famously summon with it during the first task?|His Firebolt|The Golden Egg|His wand|The Sorting Hat
Expelliarmus|1|Whose signature spell is it known as?|Harry Potter's|Voldemort's|Dumbledore's|Snape's
Expecto Patronum|2|What form did Harry's Patronus take?|A stag|An otter|A doe|A phoenix
Alohomora|2|In which book was it first used?|The first book|The third book|The fifth book|The seventh book
Riddikulus|2|What emotion must you use to defeat its target?|Laughter|Anger|Fear|Sadness
Obliviate|1|Which professor's attempt with it backfired?|Gilderoy Lockhart|Remus Lupin|Minerva McGonagall|Filius Flitwick
Protego|2|What does it reflect back?|Minor spells and hexes|Only sunlight|Only physical objects|Only the weather
Rictusempra|2|Who used it in the Dueling Club?|Harry Potter|Ron Weasley|Neville Longbottom|Luna Lovegood
Diffindo|2|What did Harry use it on to delay Cedric?|Cedric's bag|Cedric's wand|Cedric's broom|Cedric's robes
Petrificus Totalus|2|Who used it on Neville in the first book?|Hermione Granger|Draco Malfoy|Harry Potter|Ron Weasley
Muffliato|2|Who invented it?|The Half-Blood Prince (Snape)|Hermione Granger|Fred and George Weasley|Gilderoy Lockhart
Episkey|2|What did Tonks fix with it?|Harry's broken nose|Ron's broken leg|Hermione's teeth|Neville's wrist
Densaugeo|2|Who was hit by it in the fourth book?|Hermione Granger|Ron Weasley|Neville Longbottom|Ginny Weasley
Aguamenti|2|What did Harry use it for in the cave?|To get water for Dumbledore|To put out a fire|To fill a cauldron|To escape the Inferi
Silencio|2|What does it do to the target?|Makes it unable to make sound|Makes it invisible|Makes it freeze|Makes it float
Charizard|1|Which Pokémon does it evolve from?|Charmeleon|Charmander|Vulpix|Growlithe
Bulbasaur|1|Which Pokémon does it evolve into?|Ivysaur|Venusaur|Oddish|Bellsprout
Squirtle|1|Which Pokémon does it evolve into?|Wartortle|Blastoise|Psyduck|Poliwag
Gengar|2|Which Pokémon does it evolve from?|Haunter|Gastly|Misdreavus|Duskull
Lapras|2|What is it famous for doing?|Ferrying people across water|Digging tunnels|Flying at high speed|Causing earthquakes
Onix|1|What type is it?|Rock / Ground|Steel / Ground|Rock only|Ground / Dragon
Arcanine|2|What item evolves Growlithe into it?|Fire Stone|Thunder Stone|Moon Stone|Leaf Stone
Alakazam|2|Which Pokémon does it evolve from?|Kadabra|Abra|Hypno|Drowzee
Solosis|2|Which Pokémon does it evolve into?|Duosion|Reuniclus|Gothorita|Kirlia
Espeon|2|What type is it?|Psychic|Dark|Fairy|Ghost
Milotic|2|What type is it?|Water|Water / Dragon|Water / Fairy|Water / Ice
Kabutops|2|What is it revived from?|A fossil|A meteor|An egg|A gem
Zygarde|3|What is it said to monitor?|The ecosystem|The weather|Time|Dreams
Nihilego|2|What group of Pokémon does it belong to?|Ultra Beasts|Mythical birds|Fossil Pokémon|Starters
Xerneas|2|What is it said to represent?|Life|Destruction|Order|Time
Toxicroak|2|Which Pokémon evolves into it?|Croagunk|Grimer|Ekans|Poliwag
Medusa|1|Who killed her?|Perseus|Theseus|Heracles|Jason
Poseidon|1|Which object is he known for wielding?|Trident|Thunderbolt|Bow|Hammer
Cerberus|1|How many heads is he usually described as having?|Three|Two|Seven|Nine
Anubis|2|Which animal head is he shown with?|Jackal|Falcon|Ibis|Crocodile
Persephone|2|Which fruit bound her to the underworld?|Pomegranate seeds|Apples|Figs|Grapes
Hecate|2|Which mythology is she from?|Greek|Norse|Egyptian|Celtic
Aphrodite|2|What is her Roman counterpart?|Venus|Minerva|Diana|Juno
Fenrir|2|What is he destined to do at Ragnarok?|Swallow Odin|Kill Thor|Destroy Bifrost|Free Loki
Thanatos|2|Who is his twin brother?|Hypnos|Morpheus|Eros|Ares
Charon|2|What payment did he require?|A coin (obol)|A golden apple|A lock of hair|A song
Arachne|1|What was she transformed into?|A spider|A snake|A bird|A tree
Heimdall|2|What instrument will he sound at Ragnarok?|The Gjallarhorn|A lyre|A drum|A flute
Alecto|2|What does her name mean?|Unceasing|Jealous|Avenging murder|Fate
Amphisbaena|3|According to legend, it was born from the blood of which figure?|Medusa|Prometheus|Typhon|Ymir
Eurydice|2|What mistake doomed her return from the underworld?|Orpheus looked back at her|She ate pomegranate seeds|She spoke to Charon|She lost a golden coin
Jormungandr|2|Who is its father?|Loki|Odin|Thor|Tyr
Atorvastatin|1|Which adverse effect involving muscle is classic?|Myopathy|Gingival hyperplasia|Ototoxicity|Pulmonary fibrosis
Warfarin|1|Which lab test is used to monitor it?|INR (prothrombin time)|aPTT|Anti-Xa level|Platelet count
Furosemide|2|Which toxicity is characteristic at high doses?|Ototoxicity|Gingival hyperplasia|Pulmonary fibrosis|Hirsutism
Prednisone|1|Which long-term adverse effect is classic?|Osteoporosis|Hypoglycemia|Hyperkalemia|Weight loss
Doxycycline|2|Why is it typically avoided in young children?|Tooth discoloration|Gray baby syndrome|Tendon rupture|Red man syndrome
Vancomycin|2|Which infusion reaction is classic when given too fast?|Flushing (vancomycin infusion reaction)|Tendon rupture|Bradycardia|Seizures
Digoxin|2|Which visual change is classic in toxicity?|Yellow-green vision|Blue-tinted vision|Tunnel vision|Double vision
Dabigatran|3|Which drug reverses it?|Idarucizumab|Andexanet alfa|Protamine|Vitamin K
Tamoxifen|3|Long-term use increases the risk of which cancer?|Endometrial cancer|Ovarian cancer|Cervical cancer|Thyroid cancer
Mycobacterium tuberculosis|2|What is a calcified primary lung lesion plus a hilar node called?|Ghon complex|Simon focus|Rasmussen aneurysm|Kerley lines
Streptococcus pyogenes|2|Which test detects its prior infection?|Anti-streptolysin O (ASO) titer|Coagulase|Optochin|CAMP test
Varicella-zoster|1|Where does it stay latent?|Dorsal root ganglia|Bone marrow|Liver|Kidneys
Orthohepadna…|2|Which result alone indicates vaccination, not infection?|Anti-HBs positive|HBsAg positive|Anti-HBc IgM positive|HBeAg positive
Rubeola|3|Which rare late brain complication can follow it?|Subacute sclerosing panencephalitis|Progressive multifocal leukoencephalopathy|Creutzfeldt-Jakob disease|Guillain-Barré syndrome
Cytomegalo…|2|Which brain finding is classic in congenital infection?|Periventricular calcifications|Ring-enhancing lesions|Cerebellar atrophy|Hydatid cysts
Biceps brachii|1|Besides elbow flexion, what is its major action?|Forearm supination|Forearm pronation|Wrist extension|Shoulder internal rotation
Gastrocnemius|1|Which nerve innervates it?|Tibial|Common fibular|Femoral|Obturator
Scaphoid|2|Why are its fractures concerning?|Risk of avascular necrosis|Risk of radial artery rupture|Risk of compartment syndrome of the arm|Risk of fat embolism
Trypanosoma brucei|3|How does it evade the immune system?|Antigenic variation of surface glycoproteins|A thick capsule|Hiding in red blood cells|Forming endospores
Trypanosoma cruzi|2|Which chronic gut manifestations can it cause?|Megaesophagus and megacolon|Peptic ulcers|Gallstones|Appendicitis
Leishmania|2|Which form lives inside macrophages?|Amastigote|Trypomastigote|Promastigote|Sporozoite
Vibrio cholerae|2|How does its toxin act?|Activates Gs, raising cAMP|Inhibits Gi|Inactivates EF-2|Blocks acetylcholine release
Haemophilus influenzae|1|Which vaccine-preventable infection did type b commonly cause?|Epiglottitis and meningitis in children|Lyme disease|Tetanus|Cholera
`;
const BANK = (() => {
  const bank = MAIN.trim().split('\n').map((line, id) => {
    const [word, category, difficulty, bonusDifficulty, question, correct, a, b, c, fact] = line.split('|');
    return { id, word, category: +category, difficulty: +difficulty, fact,
      bonuses: [{ difficulty: +bonusDifficulty, question, correct, options: [correct, a, b, c] }] };
  });
  const byWord = new Map(bank.map(q => [q.word, q]));
  for (const line of ALT.trim().split('\n')) {
    const [word, difficulty, question, correct, a, b, c] = line.split('|');
    const q = byWord.get(word);
    if (q) q.bonuses.push({ difficulty: +difficulty, question, correct, options: [correct, a, b, c] });
  }
  return bank;
})();
