// Original quiz questions. Format: display | category ID | classification difficulty | bonus difficulty | question | correct | distractor 1 | distractor 2 | distractor 3 | explanation
const RAW = `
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
Candida|1|0|1|Which form is characteristic of Candida albicans on a germ tube test?|Germ tubes|Spherules|Broad nonseptate hyphae|Cigar-shaped yeast|Candida albicans forms germ tubes under appropriate laboratory conditions.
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
`;
const BANK = RAW.trim().split('\n').map((line,id)=>{
 const [word,category,difficulty,bonusDifficulty,question,correct,...rest]=line.split('|');
 const [a,b,c,fact]=rest;
 return {id,word,category:+category,difficulty:+difficulty,bonusDifficulty:+bonusDifficulty,question,correct,options:[correct,a,b,c],fact};
});

