# Medical Sources

Every curated mapping or explanation must list its source here before it's committed (AGENTS.md Sections 92 and 116). Prefer authoritative references such as MedlinePlus, NIH/NIDDK, NHS, or peer-reviewed clinical chemistry references.

Entries marked "pending" were drafted by the developer (with AI assistance) from the listed source and have **not yet been reviewed by a medical professional**. The app shows "Pending review by a medical professional" under each such explanation. Who reviews them is an open decision (see PROGRESS.md).

| Normalized term | Content | Source | Reviewed by | Date |
|---|---|---|---|---|
| creatinine | Terminology mapping (kidneys), explanation, above/below-range associations | MedlinePlus, Creatinine Test: https://medlineplus.gov/lab-tests/creatinine-test/ | pending | 2026-09-29 |
| estimated_glomerular_filtration_rate | Terminology mapping (kidneys), explanation, below-range associations | MedlinePlus, Glomerular Filtration Rate (GFR) Test: https://medlineplus.gov/lab-tests/glomerular-filtration-rate-gfr-test/ | pending | 2026-09-29 |
| alanine_aminotransferase | Terminology mapping (liver), explanation, above/below-range associations | MedlinePlus, ALT Blood Test: https://medlineplus.gov/lab-tests/alt-blood-test/ | pending | 2026-09-29 |
| blood_urea_nitrogen, urea | Terminology mapping (kidneys), explanation, above/below-range associations | MedlinePlus, BUN (Blood Urea Nitrogen): https://medlineplus.gov/lab-tests/bun-blood-urea-nitrogen/ | pending | 2026-09-30 |
| aspartate_aminotransferase | Terminology mapping (liver), explanation, above-range associations | MedlinePlus, AST Test: https://medlineplus.gov/lab-tests/ast-test/ | pending | 2026-09-30 |
| gamma_glutamyl_transferase | Terminology mapping (liver), explanation, above-range associations | MedlinePlus, Gamma-glutamyl Transferase (GGT) Test: https://medlineplus.gov/lab-tests/gamma-glutamyl-transferase-ggt-test/ | pending | 2026-09-30 |
| bilirubin_total, bilirubin_direct, bilirubin_indirect | Terminology mapping (liver), explanations, above/below-range associations | MedlinePlus, Bilirubin Blood Test: https://medlineplus.gov/lab-tests/bilirubin-blood-test/ | pending | 2026-09-30 |
| lipase | Terminology mapping (pancreas), explanation, above/below-range associations | MedlinePlus, Lipase Tests: https://medlineplus.gov/lab-tests/lipase-tests/ | pending | 2026-09-30 |
| cardiac_troponin_i, cardiac_troponin_t | Terminology mapping (heart), explanations, above-range associations | MedlinePlus, Troponin Test: https://medlineplus.gov/lab-tests/troponin-test/ | pending | 2026-09-30 |

Deliberately **not highlighted** (recognized and listed under their group, never drawn on an organ):

| Terms | Group | Why | Source |
|---|---|---|---|
| thyroid_stimulating_hormone, triiodothyronine_total, thyroxine_total, triiodothyronine_free, thyroxine_free | Thyroid | The body model has no thyroid gland mesh (Section 105) | MedlinePlus TSH Test https://medlineplus.gov/lab-tests/tsh-thyroid-stimulating-hormone-test/, Thyroxine (T4) Test https://medlineplus.gov/lab-tests/thyroxine-t4-test/, Triiodothyronine (T3) Tests https://medlineplus.gov/lab-tests/triiodothyronine-t3-tests/ |
| glucose_fasting, glucose_post_prandial, glucose_random, hemoglobin_a1c, estimated_average_glucose | Blood sugar | Body-wide (Section 89) | MedlinePlus Blood Glucose Test https://medlineplus.gov/lab-tests/blood-glucose-test/, Hemoglobin A1C Test https://medlineplus.gov/lab-tests/hemoglobin-a1c-hba1c-test/ |
| hemoglobin, hematocrit, red_blood_cell_count, mean_corpuscular_volume, mean_corpuscular_hemoglobin, mean_corpuscular_hemoglobin_concentration, red_cell_distribution_width_cv, red_cell_distribution_width_sd, white_blood_cell_count, neutrophils, lymphocytes, eosinophils, monocytes, basophils, neutrophil_lymphocyte_ratio, platelet_count, mean_platelet_volume, platelet_distribution_width | Blood count | Body-wide | MedlinePlus Complete Blood Count https://medlineplus.gov/lab-tests/complete-blood-count-cbc/ |
| cholesterol_total, triglycerides, hdl_cholesterol, ldl_cholesterol, vldl_cholesterol, non_hdl_cholesterol, cholesterol_hdl_ratio, ldl_hdl_ratio, atherogenic_index_of_plasma | Blood fats | Body-wide | MedlinePlus Cholesterol Levels https://medlineplus.gov/lab-tests/cholesterol-levels/, Triglycerides Test https://medlineplus.gov/lab-tests/triglycerides-test/ |
| sodium, potassium, chloride, bicarbonate, calcium, phosphorus, magnesium | Electrolytes and minerals | Many organs involved | MedlinePlus Electrolyte Panel https://medlineplus.gov/lab-tests/electrolyte-panel/, Calcium Blood Test https://medlineplus.gov/lab-tests/calcium-blood-test/, Phosphate in Blood https://medlineplus.gov/lab-tests/phosphate-in-blood/ |
| total_protein, globulin, albumin_globulin_ratio | Blood proteins | Made by the liver and the immune system | MedlinePlus Total Protein and A/G Ratio https://medlineplus.gov/lab-tests/total-protein-and-albumin-globulin-a-g-ratio/ |

Added mappings (pending review, 2026-09-30):

| Normalized term | Content | Source | Reviewed by | Date |
|---|---|---|---|---|
| albumin | Terminology mapping (liver: made by the liver), explanation, above/below-range associations | MedlinePlus, Albumin Blood Test: https://medlineplus.gov/lab-tests/albumin-blood-test/ | pending | 2026-09-30 |
| alkaline_phosphatase | Terminology mapping (liver and bones), explanation, above/below-range associations | MedlinePlus, Alkaline Phosphatase: https://medlineplus.gov/lab-tests/alkaline-phosphatase/ | pending | 2026-09-30 |
| ast_alt_ratio | Terminology mapping only (liver: ratio of two liver-associated enzymes). No explanation: the MedlinePlus AST page does not describe the ratio | MedlinePlus AST Test and ALT Blood Test (above) | pending | 2026-09-30 |
| systolic_blood_pressure, diastolic_blood_pressure, pulse_rate | Terminology mapping only (heart and arteries; pulse: heart) | MedlinePlus, High Blood Pressure: https://medlineplus.gov/highbloodpressure.html; Vital signs: https://medlineplus.gov/ency/article/002341.htm | pending | 2026-09-30 |
| (blood-measured groups) | Shown on the arteries and veins (layer:arteries, layer:veins) because they are measured in blood; the text says this does not point to any vessel or problem. Calcium and phosphorus also on the bones (stored in bone); ALP on liver and bones | MedlinePlus pages listed above for each group (Calcium Blood Test, Phosphate in Blood, Alkaline Phosphatase) | pending | 2026-09-30 |
| uric_acid | Terminology mapping (kidneys: removed mainly by the kidneys), explanation, above-range associations | MedlinePlus, Uric Acid Test: https://medlineplus.gov/lab-tests/uric-acid-test/ | pending | 2026-09-30 |
| total_protein, globulin, albumin_globulin_ratio | Terminology mapping (blood vessels), explanations, above/below-range associations | MedlinePlus, Total Protein and A/G Ratio: https://medlineplus.gov/lab-tests/total-protein-and-albumin-globulin-a-g-ratio/ | pending | 2026-09-30 |

Added mappings, terminology only (pending review, 2026-09-30). Each URL was opened and checked for topic on 2026-09-30. Pages marked (encyclopedia) are A.D.A.M. content on MedlinePlus: only facts are used, reworded in-house; no text is copied.

| Normalized term | Shown on | Source |
|---|---|---|
| cystatin_c | Kidneys (used to estimate eGFR) | MedlinePlus, GFR Test: https://medlineplus.gov/lab-tests/glomerular-filtration-rate-gfr-test/ |
| urine_albumin_creatinine_ratio | Kidneys | MedlinePlus, Microalbumin Creatinine Ratio: https://medlineplus.gov/lab-tests/microalbumin-creatinine-ratio/ |
| urine_specific_gravity, urine_ph | Kidneys (make urine) | MedlinePlus, Urinalysis (encyclopedia): https://medlineplus.gov/ency/article/003579.htm; Urine specific gravity test (encyclopedia): https://medlineplus.gov/ency/article/003587.htm |
| osmolality_urine; osmolality_serum; osmolality_unspecified | Kidneys; blood vessels; nothing (sample type not stated) | MedlinePlus, Osmolality Tests: https://medlineplus.gov/lab-tests/osmolality-tests/ |
| insulin | Pancreas (makes insulin) | MedlinePlus, Insulin in Blood: https://medlineplus.gov/lab-tests/insulin-in-blood/ |
| c_peptide | Pancreas | MedlinePlus, C-Peptide Test: https://medlineplus.gov/lab-tests/c-peptide-test/ |
| amylase | Pancreas (also salivary glands, not highlighted) | MedlinePlus, Amylase Test: https://medlineplus.gov/lab-tests/amylase-test/ |
| nt_probnp, bnp | Heart | MedlinePlus, Natriuretic Peptide Tests (BNP, NT-proBNP): https://medlineplus.gov/lab-tests/natriuretic-peptide-tests-bnp-nt-probnp/ |
| creatine_kinase; creatine_kinase_mb | Muscles layer; heart | MedlinePlus, Creatine Kinase: https://medlineplus.gov/lab-tests/creatine-kinase/ |
| oxygen_saturation | Lungs | MedlinePlus, Pulse Oximetry: https://medlineplus.gov/lab-tests/pulse-oximetry/ |
| arterial_po2, arterial_pco2; arterial_ph | Lungs; lungs and kidneys | MedlinePlus, Arterial Blood Gas (ABG) Test: https://medlineplus.gov/lab-tests/arterial-blood-gas-abg-test/ |
| peak_expiratory_flow | Lungs | MedlinePlus, Make peak flow a habit (encyclopedia): https://medlineplus.gov/ency/patientinstructions/000046.htm |
| respiratory_rate | Lungs | MedlinePlus, Vital signs (encyclopedia): https://medlineplus.gov/ency/article/002341.htm |
| cortisol | Adrenal glands | MedlinePlus, Cortisol Test: https://medlineplus.gov/lab-tests/cortisol-test/ |
| parathyroid_hormone | Nothing (no parathyroid mesh) | MedlinePlus, Parathyroid Hormone (PTH) Test: https://medlineplus.gov/lab-tests/parathyroid-hormone-pth-test/ |
| luteinizing_hormone, follicle_stimulating_hormone | Pituitary gland | MedlinePlus, LH Levels Test: https://medlineplus.gov/lab-tests/luteinizing-hormone-lh-levels-test/; FSH Levels Test: https://medlineplus.gov/lab-tests/follicle-stimulating-hormone-fsh-levels-test/ |
| prolactin | Pituitary gland | MedlinePlus, Prolactin Levels: https://medlineplus.gov/lab-tests/prolactin-levels/ |
| testosterone_total | Nothing (source gland depends on sex) | MedlinePlus, Testosterone Levels Test: https://medlineplus.gov/lab-tests/testosterone-levels-test/ |
| sex_hormone_binding_globulin | Liver (made mostly in the liver) | MedlinePlus, SHBG Blood Test: https://medlineplus.gov/lab-tests/shbg-blood-test/ |
| apolipoprotein_b | Blood vessels | MedlinePlus, Apolipoprotein B100 (encyclopedia): https://medlineplus.gov/ency/article/003502.htm |
| lipoprotein_a | Blood vessels | MedlinePlus, Lipoprotein (a) Blood Test: https://medlineplus.gov/lab-tests/lipoprotein-a-blood-test/ |
| reticulocyte_count | Blood vessels | MedlinePlus, Reticulocyte Count: https://medlineplus.gov/lab-tests/reticulocyte-count/ |
| erythrocyte_sedimentation_rate | Blood vessels | MedlinePlus, ESR: https://medlineplus.gov/lab-tests/erythrocyte-sedimentation-rate-esr/ |
| c_reactive_protein, hs_c_reactive_protein | Blood vessels | MedlinePlus, C-Reactive Protein (CRP) Test (covers hs-CRP): https://medlineplus.gov/lab-tests/c-reactive-protein-crp-test/ |
| rheumatoid_factor | Blood vessels | MedlinePlus, Rheumatoid Factor (RF) Test: https://medlineplus.gov/lab-tests/rheumatoid-factor-rf-test/ |
| immunoglobulin_g, immunoglobulin_a, immunoglobulin_m | Blood vessels | MedlinePlus, Immunoglobulins Blood Test: https://medlineplus.gov/lab-tests/immunoglobulins-blood-test/ |
| ferritin | Blood vessels | MedlinePlus, Ferritin Blood Test: https://medlineplus.gov/lab-tests/ferritin-blood-test/ |
| serum_iron, total_iron_binding_capacity, transferrin_saturation | Blood vessels | MedlinePlus, Iron Tests: https://medlineplus.gov/lab-tests/iron-tests/ |
| vitamin_b12, folate | Blood vessels | MedlinePlus, Vitamin B Test (covers B12 and folate): https://medlineplus.gov/lab-tests/vitamin-b-test/ |
| vitamin_d_25_hydroxy | Blood vessels | MedlinePlus, Vitamin D Test: https://medlineplus.gov/lab-tests/vitamin-d-test/ |
| prothrombin_time, international_normalized_ratio | Blood vessels | MedlinePlus, PT/INR: https://medlineplus.gov/lab-tests/prothrombin-time-test-and-inr-ptinr/ |
| activated_partial_thromboplastin_time | Blood vessels | MedlinePlus, PTT Test: https://medlineplus.gov/lab-tests/partial-thromboplastin-time-ptt-test/ |
| fibrinogen | Blood vessels | MedlinePlus, Fibrinogen blood test (encyclopedia): https://medlineplus.gov/ency/article/003650.htm |
| d_dimer | Blood vessels | MedlinePlus, D-Dimer Test: https://medlineplus.gov/lab-tests/d-dimer-test/ |
| zinc, copper, selenium | Blood vessels | MedlinePlus (encyclopedia): Zinc in diet https://medlineplus.gov/ency/article/002416.htm, Copper in diet https://medlineplus.gov/ency/article/002419.htm, Selenium in diet https://medlineplus.gov/ency/article/002414.htm |

Choices made to avoid overstating (Section 107): CRP (made by the liver), ferritin (stored mostly in the liver) and clotting factors (made by the liver) are shown on the blood vessels, not the liver, because a result is not specific to the liver. A bare "pH" line is not recognized, because it may be urine or blood.

Wording choices: the sources' lists include disease names; the app's lists are reworded as general possibilities and always include the ordinary non-disease causes the source names (dehydration, exercise, diet, medicines), as required by AGENTS.md Section 108. No severity, prognosis or treatment is stated.

## Explanations added 2026-09-30 (batch 2)

Drafted from the listed MedlinePlus page only, not yet reviewed by a medical professional. Skipped for lack of a clear MedlinePlus source (terminology mapping only): ast_alt_ratio, estimated_average_glucose, cystatin_c, neutrophil_lymphocyte_ratio, platelet_distribution_width, cholesterol_hdl_ratio, ldl_hdl_ratio, atherogenic_index_of_plasma, apolipoprotein_b, fibrinogen, zinc, copper, selenium, osmolality_unspecified, respiratory_rate. The MedlinePlus "Vital signs" encyclopedia page (A.D.A.M. content, no derivative use) was deliberately not used.

| Normalized term | Content | Source | Reviewed by | Date |
|---|---|---|---|---|
| activated_partial_thromboplastin_time | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Partial Thromboplastin Time (PTT) Test: https://medlineplus.gov/lab-tests/partial-thromboplastin-time-ptt-test/ | pending | 2026-09-30 |
| amylase | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Amylase Test: https://medlineplus.gov/lab-tests/amylase-test/ | pending | 2026-09-30 |
| arterial_pco2 | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Arterial Blood Gas (ABG) Test: https://medlineplus.gov/lab-tests/arterial-blood-gas-abg-test/ | pending | 2026-09-30 |
| arterial_ph | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Arterial Blood Gas (ABG) Test: https://medlineplus.gov/lab-tests/arterial-blood-gas-abg-test/ | pending | 2026-09-30 |
| arterial_po2 | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Arterial Blood Gas (ABG) Test: https://medlineplus.gov/lab-tests/arterial-blood-gas-abg-test/ | pending | 2026-09-30 |
| basophils | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Blood Differential: https://medlineplus.gov/lab-tests/blood-differential/ | pending | 2026-09-30 |
| bicarbonate | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Carbon Dioxide (CO2) in Blood: https://medlineplus.gov/lab-tests/carbon-dioxide-co2-in-blood/ | pending | 2026-09-30 |
| bnp | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Natriuretic Peptide Tests (BNP, NT-proBNP): https://medlineplus.gov/lab-tests/natriuretic-peptide-tests-bnp-nt-probnp/ | pending | 2026-09-30 |
| c_peptide | Explanation: what it measures, context, above/below-range associations | MedlinePlus: C-Peptide Test: https://medlineplus.gov/lab-tests/c-peptide-test/ | pending | 2026-09-30 |
| c_reactive_protein | Explanation: what it measures, context, above/below-range associations | MedlinePlus: C-Reactive Protein (CRP) Test: https://medlineplus.gov/lab-tests/c-reactive-protein-crp-test/ | pending | 2026-09-30 |
| calcium | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Calcium Blood Test: https://medlineplus.gov/lab-tests/calcium-blood-test/ | pending | 2026-09-30 |
| chloride | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Chloride Blood Test: https://medlineplus.gov/lab-tests/chloride-blood-test/ | pending | 2026-09-30 |
| cholesterol_total | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Cholesterol Levels: https://medlineplus.gov/lab-tests/cholesterol-levels/ | pending | 2026-09-30 |
| cortisol | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Cortisol Test: https://medlineplus.gov/lab-tests/cortisol-test/ | pending | 2026-09-30 |
| creatine_kinase | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Creatine Kinase: https://medlineplus.gov/lab-tests/creatine-kinase/ | pending | 2026-09-30 |
| creatine_kinase_mb | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Creatine Kinase: https://medlineplus.gov/lab-tests/creatine-kinase/ | pending | 2026-09-30 |
| d_dimer | Explanation: what it measures, context, above/below-range associations | MedlinePlus: D-Dimer Test: https://medlineplus.gov/lab-tests/d-dimer-test/ | pending | 2026-09-30 |
| diastolic_blood_pressure | Explanation: what it measures, context, above/below-range associations | MedlinePlus: High Blood Pressure: https://medlineplus.gov/highbloodpressure.html; MedlinePlus: Low Blood Pressure: https://medlineplus.gov/lowbloodpressure.html | pending | 2026-09-30 |
| eosinophils | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Blood Differential: https://medlineplus.gov/lab-tests/blood-differential/ | pending | 2026-09-30 |
| erythrocyte_sedimentation_rate | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Erythrocyte Sedimentation Rate (ESR): https://medlineplus.gov/lab-tests/erythrocyte-sedimentation-rate-esr/ | pending | 2026-09-30 |
| ferritin | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Ferritin Blood Test: https://medlineplus.gov/lab-tests/ferritin-blood-test/ | pending | 2026-09-30 |
| folate | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Vitamin B Test: https://medlineplus.gov/lab-tests/vitamin-b-test/ | pending | 2026-09-30 |
| follicle_stimulating_hormone | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Follicle-Stimulating Hormone (FSH) Levels Test: https://medlineplus.gov/lab-tests/follicle-stimulating-hormone-fsh-levels-test/ | pending | 2026-09-30 |
| glucose_fasting | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Blood Glucose Test: https://medlineplus.gov/lab-tests/blood-glucose-test/ | pending | 2026-09-30 |
| glucose_post_prandial | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Blood Glucose Test: https://medlineplus.gov/lab-tests/blood-glucose-test/ | pending | 2026-09-30 |
| glucose_random | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Blood Glucose Test: https://medlineplus.gov/lab-tests/blood-glucose-test/ | pending | 2026-09-30 |
| hdl_cholesterol | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Cholesterol Levels: https://medlineplus.gov/lab-tests/cholesterol-levels/ | pending | 2026-09-30 |
| hematocrit | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Hematocrit Test: https://medlineplus.gov/lab-tests/hematocrit-test/ | pending | 2026-09-30 |
| hemoglobin | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Hemoglobin Test: https://medlineplus.gov/lab-tests/hemoglobin-test/ | pending | 2026-09-30 |
| hemoglobin_a1c | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Hemoglobin A1C (HbA1c) Test: https://medlineplus.gov/lab-tests/hemoglobin-a1c-hba1c-test/ | pending | 2026-09-30 |
| hs_c_reactive_protein | Explanation: what it measures, context, above/below-range associations | MedlinePlus: C-Reactive Protein (CRP) Test: https://medlineplus.gov/lab-tests/c-reactive-protein-crp-test/ | pending | 2026-09-30 |
| immunoglobulin_a | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Immunoglobulins Blood Test: https://medlineplus.gov/lab-tests/immunoglobulins-blood-test/ | pending | 2026-09-30 |
| immunoglobulin_g | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Immunoglobulins Blood Test: https://medlineplus.gov/lab-tests/immunoglobulins-blood-test/ | pending | 2026-09-30 |
| immunoglobulin_m | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Immunoglobulins Blood Test: https://medlineplus.gov/lab-tests/immunoglobulins-blood-test/ | pending | 2026-09-30 |
| insulin | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Insulin in Blood: https://medlineplus.gov/lab-tests/insulin-in-blood/ | pending | 2026-09-30 |
| international_normalized_ratio | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Prothrombin Time Test and INR (PT/INR): https://medlineplus.gov/lab-tests/prothrombin-time-test-and-inr-ptinr/ | pending | 2026-09-30 |
| ldl_cholesterol | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Cholesterol Levels: https://medlineplus.gov/lab-tests/cholesterol-levels/ | pending | 2026-09-30 |
| lipoprotein_a | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Lipoprotein (a) Blood Test: https://medlineplus.gov/lab-tests/lipoprotein-a-blood-test/ | pending | 2026-09-30 |
| luteinizing_hormone | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Luteinizing Hormone (LH) Levels Test: https://medlineplus.gov/lab-tests/luteinizing-hormone-lh-levels-test/ | pending | 2026-09-30 |
| lymphocytes | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Blood Differential: https://medlineplus.gov/lab-tests/blood-differential/ | pending | 2026-09-30 |
| magnesium | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Magnesium Blood Test: https://medlineplus.gov/lab-tests/magnesium-blood-test/ | pending | 2026-09-30 |
| mean_corpuscular_hemoglobin | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Red Blood Cell (RBC) Indices: https://medlineplus.gov/lab-tests/red-blood-cell-rbc-indices/ | pending | 2026-09-30 |
| mean_corpuscular_hemoglobin_concentration | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Red Blood Cell (RBC) Indices: https://medlineplus.gov/lab-tests/red-blood-cell-rbc-indices/ | pending | 2026-09-30 |
| mean_corpuscular_volume | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Red Blood Cell (RBC) Indices: https://medlineplus.gov/lab-tests/red-blood-cell-rbc-indices/ | pending | 2026-09-30 |
| mean_platelet_volume | Explanation: what it measures, context, above/below-range associations | MedlinePlus: MPV Blood Test: https://medlineplus.gov/lab-tests/mpv-blood-test/ | pending | 2026-09-30 |
| monocytes | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Blood Differential: https://medlineplus.gov/lab-tests/blood-differential/ | pending | 2026-09-30 |
| neutrophils | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Blood Differential: https://medlineplus.gov/lab-tests/blood-differential/ | pending | 2026-09-30 |
| non_hdl_cholesterol | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Cholesterol Levels: https://medlineplus.gov/lab-tests/cholesterol-levels/ | pending | 2026-09-30 |
| nt_probnp | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Natriuretic Peptide Tests (BNP, NT-proBNP): https://medlineplus.gov/lab-tests/natriuretic-peptide-tests-bnp-nt-probnp/ | pending | 2026-09-30 |
| osmolality_serum | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Osmolality Tests: https://medlineplus.gov/lab-tests/osmolality-tests/ | pending | 2026-09-30 |
| osmolality_urine | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Osmolality Tests: https://medlineplus.gov/lab-tests/osmolality-tests/ | pending | 2026-09-30 |
| oxygen_saturation | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Arterial Blood Gas (ABG) Test: https://medlineplus.gov/lab-tests/arterial-blood-gas-abg-test/ | pending | 2026-09-30 |
| parathyroid_hormone | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Parathyroid Hormone (PTH) Test: https://medlineplus.gov/lab-tests/parathyroid-hormone-pth-test/ | pending | 2026-09-30 |
| peak_expiratory_flow | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Lung Function Tests: https://medlineplus.gov/lab-tests/lung-function-tests/ | pending | 2026-09-30 |
| phosphorus | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Phosphate in Blood: https://medlineplus.gov/lab-tests/phosphate-in-blood/ | pending | 2026-09-30 |
| platelet_count | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Platelet Tests: https://medlineplus.gov/lab-tests/platelet-tests/ | pending | 2026-09-30 |
| potassium | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Potassium Blood Test: https://medlineplus.gov/lab-tests/potassium-blood-test/ | pending | 2026-09-30 |
| prolactin | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Prolactin Levels: https://medlineplus.gov/lab-tests/prolactin-levels/ | pending | 2026-09-30 |
| prothrombin_time | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Prothrombin Time Test and INR (PT/INR): https://medlineplus.gov/lab-tests/prothrombin-time-test-and-inr-ptinr/ | pending | 2026-09-30 |
| pulse_rate | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Arrhythmia: https://medlineplus.gov/arrhythmia.html | pending | 2026-09-30 |
| red_blood_cell_count | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Red Blood Cell (RBC) Count: https://medlineplus.gov/lab-tests/red-blood-cell-rbc-count/ | pending | 2026-09-30 |
| red_cell_distribution_width_cv | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Red Blood Cell (RBC) Indices: https://medlineplus.gov/lab-tests/red-blood-cell-rbc-indices/ | pending | 2026-09-30 |
| red_cell_distribution_width_sd | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Red Blood Cell (RBC) Indices: https://medlineplus.gov/lab-tests/red-blood-cell-rbc-indices/ | pending | 2026-09-30 |
| reticulocyte_count | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Reticulocyte Count: https://medlineplus.gov/lab-tests/reticulocyte-count/ | pending | 2026-09-30 |
| rheumatoid_factor | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Rheumatoid Factor (RF) Test: https://medlineplus.gov/lab-tests/rheumatoid-factor-rf-test/ | pending | 2026-09-30 |
| serum_iron | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Iron Tests: https://medlineplus.gov/lab-tests/iron-tests/ | pending | 2026-09-30 |
| sex_hormone_binding_globulin | Explanation: what it measures, context, above/below-range associations | MedlinePlus: SHBG Blood Test: https://medlineplus.gov/lab-tests/shbg-blood-test/ | pending | 2026-09-30 |
| sodium | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Sodium Blood Test: https://medlineplus.gov/lab-tests/sodium-blood-test/ | pending | 2026-09-30 |
| systolic_blood_pressure | Explanation: what it measures, context, above/below-range associations | MedlinePlus: High Blood Pressure: https://medlineplus.gov/highbloodpressure.html; MedlinePlus: Low Blood Pressure: https://medlineplus.gov/lowbloodpressure.html | pending | 2026-09-30 |
| testosterone_total | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Testosterone Levels Test: https://medlineplus.gov/lab-tests/testosterone-levels-test/ | pending | 2026-09-30 |
| thyroid_stimulating_hormone | Explanation: what it measures, context, above/below-range associations | MedlinePlus: TSH (Thyroid-stimulating hormone) Test: https://medlineplus.gov/lab-tests/tsh-thyroid-stimulating-hormone-test/ | pending | 2026-09-30 |
| thyroxine_free | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Thyroxine (T4) Test: https://medlineplus.gov/lab-tests/thyroxine-t4-test/ | pending | 2026-09-30 |
| thyroxine_total | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Thyroxine (T4) Test: https://medlineplus.gov/lab-tests/thyroxine-t4-test/ | pending | 2026-09-30 |
| total_iron_binding_capacity | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Iron Tests: https://medlineplus.gov/lab-tests/iron-tests/ | pending | 2026-09-30 |
| transferrin_saturation | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Iron Tests: https://medlineplus.gov/lab-tests/iron-tests/ | pending | 2026-09-30 |
| triglycerides | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Triglycerides Test: https://medlineplus.gov/lab-tests/triglycerides-test/ | pending | 2026-09-30 |
| triiodothyronine_free | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Triiodothyronine (T3) Tests: https://medlineplus.gov/lab-tests/triiodothyronine-t3-tests/ | pending | 2026-09-30 |
| triiodothyronine_total | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Triiodothyronine (T3) Tests: https://medlineplus.gov/lab-tests/triiodothyronine-t3-tests/ | pending | 2026-09-30 |
| urine_albumin_creatinine_ratio | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Microalbumin Creatinine Ratio: https://medlineplus.gov/lab-tests/microalbumin-creatinine-ratio/ | pending | 2026-09-30 |
| urine_ph | Explanation: what it measures, context, above/below-range associations | MedlinePlus Medical Encyclopedia: Urine pH test: https://medlineplus.gov/ency/article/003583.htm | pending | 2026-09-30 |
| urine_specific_gravity | Explanation: what it measures, context, above/below-range associations | MedlinePlus Medical Encyclopedia: Urine specific gravity test: https://medlineplus.gov/ency/article/003587.htm | pending | 2026-09-30 |
| vitamin_b12 | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Vitamin B Test: https://medlineplus.gov/lab-tests/vitamin-b-test/ | pending | 2026-09-30 |
| vitamin_d_25_hydroxy | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Vitamin D Test: https://medlineplus.gov/lab-tests/vitamin-d-test/ | pending | 2026-09-30 |
| vldl_cholesterol | Explanation: what it measures, context, above/below-range associations | MedlinePlus: Cholesterol Levels: https://medlineplus.gov/lab-tests/cholesterol-levels/ | pending | 2026-09-30 |
| white_blood_cell_count | Explanation: what it measures, context, above/below-range associations | MedlinePlus: White Blood Count (WBC): https://medlineplus.gov/lab-tests/white-blood-count-wbc/ | pending | 2026-09-30 |


## Added mappings, terminology only (pending review, 2026-10-06)

Serology terms sourced from WHO fact sheets, CDC info pages, and MedlinePlus lab-test pages. Tumor markers from MedlinePlus and NCI. Urine dipstick and microscopy from MedlinePlus Urinalysis. Hormones and vitamins from MedlinePlus. Each normalizedTerm was confirmed against its source on 2026-10-06.

### Serology (infectious disease markers)

| Normalized term | Shown on | Source |
|---|---|---|
| hbsag, hbsab, hbeag, hbeab, hbcab_igm, hbcab_igg | Liver (hepatitis B targets the liver) | WHO Hepatitis B Fact Sheet: https://www.who.int/news-room/fact-sheets/detail/hepatitis-b; MedlinePlus Hepatitis B Test: https://medlineplus.gov/lab-tests/hepatitis-b-test/ |
| anti_hcv | Liver (hepatitis C targets the liver) | WHO Hepatitis C Fact Sheet: https://www.who.int/news-room/fact-sheets/detail/hepatitis-c; MedlinePlus Hepatitis C Test: https://medlineplus.gov/lab-tests/hepatitis-c-test/ |
| hiv_antibody, hiv_combo | Blood vessels (systemic) | WHO HIV Fact Sheet: https://www.who.int/news-room/fact-sheets/detail/hiv-aids; MedlinePlus HIV Test: https://medlineplus.gov/lab-tests/hiv-test/ |
| dengue_ns1, dengue_igm, dengue_igg | Blood vessels (dengue is a blood-borne viral infection) | WHO Dengue Fact Sheet: https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue; CDC Dengue: https://www.cdc.gov/dengue/ |
| malaria_antigen | Blood vessels and spleen (malaria infects red blood cells; the spleen filters them) | WHO Malaria Fact Sheet: https://www.who.int/news-room/fact-sheets/detail/malaria; CDC Malaria: https://www.cdc.gov/malaria/ |
| widal_typhi_o, widal_typhi_h | Small intestine (typhoid fever primarily affects the intestine) | MedlinePlus Typhoid Fever: https://medlineplus.gov/typhoidfever.html; CDC Typhoid: https://www.cdc.gov/typhoid-fever/ |
| vdrl, rpr | Blood vessels (syphilis screening, systemic) | MedlinePlus Syphilis Tests: https://medlineplus.gov/lab-tests/syphilis-tests/; CDC Syphilis: https://www.cdc.gov/syphilis/ |
| h_pylori_igg | Stomach (H. pylori colonizes the stomach) | MedlinePlus H. Pylori Testing: https://medlineplus.gov/lab-tests/helicobacter-pylori-h-pylori-tests/ |
| covid_19_antigen, sars_cov_2_antibody | Lungs (SARS-CoV-2 primarily affects the respiratory system) | WHO COVID-19: https://www.who.int/health-topics/coronavirus; MedlinePlus COVID-19 Test: https://medlineplus.gov/lab-tests/coronavirus-testing/ |
| chikungunya_igm | Blood vessels (systemic viral infection) | WHO Chikungunya Fact Sheet: https://www.who.int/news-room/fact-sheets/detail/chikungunya; CDC Chikungunya: https://www.cdc.gov/chikungunya/ |
| leptospira_igm | Kidneys and liver (leptospirosis can affect kidneys and liver) | MedlinePlus Leptospirosis: https://medlineplus.gov/ency/article/001376.htm; CDC Leptospirosis: https://www.cdc.gov/leptospirosis/ |
| toxoplasma_igg, toxoplasma_igm | Blood vessels (systemic) | MedlinePlus Toxoplasmosis Test: https://medlineplus.gov/lab-tests/toxoplasmosis-test/; CDC Toxoplasmosis: https://www.cdc.gov/toxoplasmosis/ |
| cmv_igg, cmv_igm | Blood vessels (CMV is a systemic herpes virus) | MedlinePlus CMV Test: https://medlineplus.gov/lab-tests/cmv-test/; CDC CMV: https://www.cdc.gov/cmv/ |
| ebv_vca_igm | Blood vessels (EBV is systemic) | MedlinePlus Epstein-Barr Virus (EBV) Test: https://medlineplus.gov/lab-tests/epstein-barr-virus-ebv-test/ |

### Tumor markers

| Normalized term | Shown on | Source |
|---|---|---|
| prostate_specific_antigen_total, prostate_specific_antigen_free | Prostate | MedlinePlus Prostate-Specific Antigen (PSA) Test: https://medlineplus.gov/lab-tests/prostate-specific-antigen-psa-test/; NCI PSA Fact Sheet: https://www.cancer.gov/types/prostate/psa-fact-sheet |
| carcinoembryonic_antigen | Large intestine (most commonly associated with colorectal tissue) | MedlinePlus CEA Test: https://medlineplus.gov/lab-tests/cea-test/; NCI Tumor Markers: https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-markers-fact-sheet |
| alpha_fetoprotein | Liver | MedlinePlus Alpha-Fetoprotein (AFP) Tumor Marker Test: https://medlineplus.gov/lab-tests/alpha-fetoprotein-afp-tumor-marker-test/; NCI Tumor Markers: https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-markers-fact-sheet |
| ca_19_9 | Pancreas (most commonly associated with pancreatic tissue) | MedlinePlus CA 19-9 Blood Test (Pancreatic Cancer): https://medlineplus.gov/lab-tests/ca-19-9-blood-test-pancreatic-cancer/; NCI Tumor Markers: https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-markers-fact-sheet |
| ca_15_3 | Blood vessels (non-specific; used as a general marker) | MedlinePlus Tumor Marker Tests: https://medlineplus.gov/lab-tests/tumor-marker-tests/; NCI Tumor Markers: https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-markers-fact-sheet |
| lactate_dehydrogenase | Blood vessels (found in many tissues) | MedlinePlus Lactate Dehydrogenase (LDH) Test: https://medlineplus.gov/lab-tests/lactate-dehydrogenase-ldh-test/ |
| haptoglobin | Blood vessels (binds free hemoglobin in blood) | MedlinePlus Haptoglobin (HP) Test: https://medlineplus.gov/lab-tests/haptoglobin-hp-test/ |

### Urine dipstick and microscopy

| Normalized term | Shown on | Source |
|---|---|---|
| urine_protein, urine_glucose, urine_ketones | Kidneys (urine composition reflects kidney filtration) | MedlinePlus Urinalysis: https://medlineplus.gov/lab-tests/urinalysis/ |
| urine_blood, urine_rbc | Kidneys and urinary bladder | MedlinePlus Urinalysis: https://medlineplus.gov/lab-tests/urinalysis/; MedlinePlus Red Blood Cells in Urine: https://medlineplus.gov/lab-tests/red-blood-cells-in-urine/ |
| urine_bilirubin, urine_urobilinogen | Liver (bilirubin is processed by the liver) | MedlinePlus Urinalysis: https://medlineplus.gov/lab-tests/urinalysis/; MedlinePlus Bilirubin in Urine: https://medlineplus.gov/lab-tests/bilirubin-in-urine/ |
| urine_nitrite, urine_leukocyte_esterase, urine_wbc | Urinary bladder and kidneys (markers of urinary tract involvement) | MedlinePlus Urinalysis: https://medlineplus.gov/lab-tests/urinalysis/; MedlinePlus Bacteria in Urine: https://medlineplus.gov/lab-tests/bacteria-in-urine/ |
| urine_microalbumin, urine_creatinine | Kidneys | MedlinePlus Microalbumin Creatinine Ratio: https://medlineplus.gov/lab-tests/microalbumin-creatinine-ratio/ |

### Hormones

| Normalized term | Shown on | Source |
|---|---|---|
| acth | Pituitary gland | MedlinePlus ACTH Test: https://medlineplus.gov/lab-tests/acth-adrenocorticotropic-hormone-test/ |
| growth_hormone | Pituitary gland | MedlinePlus Growth Hormone Tests: https://medlineplus.gov/lab-tests/growth-hormone-tests/ |
| aldosterone | Adrenal glands | MedlinePlus Aldosterone Test: https://medlineplus.gov/lab-tests/aldosterone-test/ |
| renin | Kidneys (produced by the kidneys) | MedlinePlus Renin Test: https://medlineplus.gov/lab-tests/renin-test/ |
| calcitonin | Nothing (no thyroid C-cell mesh in the model) | MedlinePlus Calcitonin Test: https://medlineplus.gov/lab-tests/calcitonin-test/ |

### Vitamins and related

| Normalized term | Shown on | Source |
|---|---|---|
| vitamin_b6 | Blood vessels (measured in blood) | MedlinePlus Vitamin B Test: https://medlineplus.gov/lab-tests/vitamin-b-test/ |
| vitamin_a | Blood vessels | MedlinePlus Vitamin A Test: https://medlineplus.gov/lab-tests/vitamin-a-test/ |
| vitamin_e | Blood vessels | MedlinePlus Vitamin E: https://medlineplus.gov/ency/article/002406.htm |
| vitamin_k | Blood vessels | MedlinePlus Prothrombin Time Test and INR (PT/INR): https://medlineplus.gov/lab-tests/prothrombin-time-test-and-inr-ptinr/ |
| homocysteine | Blood vessels | MedlinePlus Homocysteine Test: https://medlineplus.gov/lab-tests/homocysteine-test/ |

### Inflammation and immunity

| Normalized term | Shown on | Source |
|---|---|---|
| procalcitonin | Blood vessels (systemic inflammation marker) | MedlinePlus Procalcitonin Test: https://medlineplus.gov/lab-tests/procalcitonin-test/ |
| anti_nuclear_antibody | Blood vessels (autoimmune marker, systemic) | MedlinePlus ANA (Antinuclear Antibody) Test: https://medlineplus.gov/lab-tests/ana-antinuclear-antibody-test/ |
| anti_ccp | Blood vessels (autoimmune marker for rheumatoid arthritis) | MedlinePlus Anti-CCP Antibody Test: https://medlineplus.gov/lab-tests/anti-ccp-antibody-test/ |
| complement_c3, complement_c4 | Blood vessels (complement system in blood) | MedlinePlus Complement Test: https://medlineplus.gov/lab-tests/complement-test/ |
| immunoglobulin_e | Blood vessels (allergy-associated immunoglobulin) | MedlinePlus Immunoglobulins Blood Test: https://medlineplus.gov/lab-tests/immunoglobulins-blood-test/; MedlinePlus Allergy Blood Test: https://medlineplus.gov/lab-tests/allergy-blood-test/ |

### Liver and metabolic

| Normalized term | Shown on | Source |
|---|---|---|
| ammonia | Liver (the liver converts ammonia to urea) | MedlinePlus Ammonia Test: https://medlineplus.gov/lab-tests/ammonia-test/ |
| lactate | Blood vessels (produced by many tissues during metabolism) | MedlinePlus Lactic Acid Test: https://medlineplus.gov/lab-tests/lactic-acid-test/ |

## Explanation source URLs added 2026-10-06 (registration follow-up)

The following source URLs are cited in the `sources[]` field of the explanation JSON files registered in `lib/medical/explanations.ts`. They are recorded here per AGENTS.md Section 116 so every explanation's source is logged. Each entry is pending review by a medical professional.

| Normalized term | Source title | URL |
|---|---|---|
| acth | MedlinePlus: ACTH Test | https://medlineplus.gov/lab-tests/acth-test/ |
| alpha_fetoprotein | MedlinePlus: AFP Tumor Marker Test | https://medlineplus.gov/lab-tests/afp-tumor-marker-test/ |
| ammonia | MedlinePlus: Ammonia Levels | https://medlineplus.gov/lab-tests/ammonia-levels/ |
| anti_hcv | CDC: Hepatitis C | https://www.cdc.gov/hepatitis/hcv/ |
| apolipoprotein_b | MedlinePlus: Apolipoprotein B100 | https://medlineplus.gov/lab-tests/apolipoprotein-b100-apob/ |
| ast_alt_ratio | MedlinePlus: Liver Function Tests | https://medlineplus.gov/lab-tests/liver-function-tests/ |
| ca_15_3 | MedlinePlus: CA 15-3 Blood Test | https://medlineplus.gov/lab-tests/ca-15-3-blood-test/ |
| cmv_igg | MedlinePlus: CMV Tests | https://medlineplus.gov/lab-tests/cytomegalovirus-cmv-tests/ |
| cmv_igg | CDC: Cytomegalovirus (CMV) | https://www.cdc.gov/cytomegalovirus/ |
| cmv_igm | MedlinePlus: CMV Tests | https://medlineplus.gov/lab-tests/cytomegalovirus-cmv-tests/ |
| cmv_igm | CDC: Cytomegalovirus (CMV) | https://www.cdc.gov/cytomegalovirus/ |
| covid_19_antigen | CDC: COVID-19 Testing | https://www.cdc.gov/covid/testing/ |
| cystatin_c | MedlinePlus: Cystatin C Test | https://medlineplus.gov/lab-tests/cystatin-c/ |
| dengue_igg | CDC: Dengue Testing | https://www.cdc.gov/dengue/testing/ |
| dengue_igg | WHO: Dengue (fact sheet) | https://www.who.int/health-topics/dengue-and-dengue-haemorrhagic-fever |
| dengue_igm | CDC: Dengue Testing | https://www.cdc.gov/dengue/testing/ |
| dengue_igm | WHO: Dengue (fact sheet) | https://www.who.int/health-topics/dengue-and-dengue-haemorrhagic-fever |
| dengue_ns1 | CDC: Dengue Testing | https://www.cdc.gov/dengue/testing/ |
| dengue_ns1 | WHO: Dengue (fact sheet) | https://www.who.int/health-topics/dengue-and-dengue-haemorrhagic-fever |
| ebv_vca_igm | MedlinePlus: EBV Antibody Tests | https://medlineplus.gov/lab-tests/ebv-antibody-tests/ |
| ebv_vca_igm | CDC: Epstein-Barr Virus | https://www.cdc.gov/epstein-barr/ |
| estimated_average_glucose | MedlinePlus: Hemoglobin A1C Test | https://medlineplus.gov/lab-tests/hemoglobin-a1c/ |
| fibrinogen | MedlinePlus: Fibrinogen Test | https://medlineplus.gov/lab-tests/fibrinogen-test/ |
| h_pylori_igg | MedlinePlus: H. pylori Tests | https://medlineplus.gov/lab-tests/h-pylori-tests/ |
| hbcab_igg | CDC: Hepatitis B | https://www.cdc.gov/hepatitis/hbv/ |
| hbcab_igm | CDC: Hepatitis B | https://www.cdc.gov/hepatitis/hbv/ |
| hbeab | CDC: Hepatitis B | https://www.cdc.gov/hepatitis/hbv/ |
| hbeag | CDC: Hepatitis B | https://www.cdc.gov/hepatitis/hbv/ |
| hbsab | CDC: Hepatitis B | https://www.cdc.gov/hepatitis/hbv/ |
| hbsag | CDC: Hepatitis B | https://www.cdc.gov/hepatitis/hbv/ |
| hiv_antibody | MedlinePlus: HIV Screening Test | https://medlineplus.gov/lab-tests/hiv-screening-test/ |
| hiv_antibody | CDC: HIV Testing | https://www.cdc.gov/hiv/testing/ |
| hiv_combo | MedlinePlus: HIV Screening Test | https://medlineplus.gov/lab-tests/hiv-screening-test/ |
| hiv_combo | CDC: HIV Testing | https://www.cdc.gov/hiv/testing/ |
| malaria_antigen | CDC: Malaria Diagnosis | https://www.cdc.gov/malaria/diagnosis/ |
| osmolality_unspecified | MedlinePlus: Osmolality Test | https://medlineplus.gov/lab-tests/osmolality-test/ |
| sars_cov_2_antibody | CDC: COVID-19 Antibody (Serology) Testing | https://www.cdc.gov/covid/testing/ |
| urine_blood | MedlinePlus: Blood in Urine | https://medlineplus.gov/lab-tests/blood-in-urine/ |
| urine_glucose | MedlinePlus: Glucose in Urine Test | https://medlineplus.gov/lab-tests/glucose-in-urine-test/ |
| urine_ketones | MedlinePlus: Ketones in Urine | https://medlineplus.gov/lab-tests/ketones-in-urine/ |
| urine_protein | MedlinePlus: Protein in Urine | https://medlineplus.gov/lab-tests/protein-in-urine/ |
| vitamin_a | MedlinePlus: Vitamin A | https://medlineplus.gov/ency/article/003570.htm |
| vitamin_b1 | MedlinePlus: Thiamine (Vitamin B1) | https://medlineplus.gov/ency/article/003705.htm |
| vitamin_b6 | MedlinePlus: Vitamin B6 | https://medlineplus.gov/ency/article/003572.htm |
| vitamin_e | MedlinePlus: Vitamin E | https://medlineplus.gov/ency/article/003571.htm |
| vitamin_k | MedlinePlus: Vitamin K | https://medlineplus.gov/ency/article/003574.htm |
| widal_typhi_h | WHO: Typhoid | https://www.who.int/news-room/fact-sheets/detail/typhoid |
| widal_typhi_o | WHO: Typhoid | https://www.who.int/news-room/fact-sheets/detail/typhoid |


## Batch 3: autoimmune, thyroid antibodies, serology, stool, enzymes, cardiac, semen, allergy (added 2026-10-06)

| normalizedTerm | displayName | group | sources |
|---|---|---|---|
| anti_dsdna_antibody | Anti-dsDNA antibody | autoimmune | MedlinePlus: Antinuclear Antibody (ANA) Test: https://medlineplus.gov/lab-tests/ana-antinuclear-antibody-test/ |
| anti_smith_antibody | Anti-Smith (anti-Sm) antibody | autoimmune | MedlinePlus: Antinuclear Antibody (ANA) Test: https://medlineplus.gov/lab-tests/ana-antinuclear-antibody-test/ |
| anca_antibody | ANCA (anti-neutrophil cytoplasmic antibody) | autoimmune | MedlinePlus: ANCA / Vasculitis Autoantibodies: https://medlineplus.gov/lab-tests/anca-vasculitis/ |
| anti_ssa_ro_antibody | Anti-SSA (Ro) antibody | autoimmune | MedlinePlus: Antinuclear Antibody (ANA) Test: https://medlineplus.gov/lab-tests/ana-antinuclear-antibody-test/ |
| anti_ssb_la_antibody | Anti-SSB (La) antibody | autoimmune | MedlinePlus: Antinuclear Antibody (ANA) Test: https://medlineplus.gov/lab-tests/ana-antinuclear-antibody-test/ |
| hla_b27 | HLA-B27 | autoimmune | MedlinePlus: HLA-B27: https://medlineplus.gov/lab-tests/hla-b27/ |
| antistreptolysin_o | ASO (antistreptolysin O) | autoimmune | MedlinePlus: ASO (Antistreptolysin O) Test: https://medlineplus.gov/lab-tests/aso-antistreptolysin-o-test/ |
| anticardiolipin_igg | Anticardiolipin antibody IgG (aCL IgG) | autoimmune | MedlinePlus: Antiphospholipid Antibodies: https://medlineplus.gov/lab-tests/antiphospholipid-antibodies/ |
| anticardiolipin_igm | Anticardiolipin antibody IgM (aCL IgM) | autoimmune | MedlinePlus: Antiphospholipid Antibodies: https://medlineplus.gov/lab-tests/antiphospholipid-antibodies/ |
| lupus_anticoagulant | Lupus anticoagulant | autoimmune | MedlinePlus: Antiphospholipid Antibodies: https://medlineplus.gov/lab-tests/antiphospholipid-antibodies/ |
| complement_ch50 | Complement CH50 (total hemolytic complement) | autoimmune | MedlinePlus: Complement Test: https://medlineplus.gov/lab-tests/complement-blood-test/ |
| anti_tpo_antibody | Anti-TPO antibody (thyroid peroxidase antibody) | thyroid | MedlinePlus: Thyroid Antibodies: https://medlineplus.gov/lab-tests/thyroid-antibodies/ |
| anti_thyroglobulin_antibody | Anti-thyroglobulin antibody | thyroid | MedlinePlus: Thyroid Antibodies: https://medlineplus.gov/lab-tests/thyroid-antibodies/ |
| thyroglobulin | Thyroglobulin | thyroid | MedlinePlus: Thyroglobulin: https://medlineplus.gov/lab-tests/thyroglobulin/ |
| reverse_t3 | Reverse T3 (rT3) | thyroid | MedlinePlus: T3 Test: https://medlineplus.gov/lab-tests/t3-test/ |
| rubella_igg | Rubella IgG antibody | serology | MedlinePlus: Rubella Test: https://medlineplus.gov/lab-tests/rubella-test/ |
| rubella_igm | Rubella IgM antibody | serology | MedlinePlus: Rubella Test: https://medlineplus.gov/lab-tests/rubella-test/ |
| hsv_1_igg | HSV-1 IgG antibody | serology | MedlinePlus: Herpes (HSV) Test: https://medlineplus.gov/lab-tests/herpes-hsv-test/ |
| hsv_2_igg | HSV-2 IgG antibody | serology | MedlinePlus: Herpes (HSV) Test: https://medlineplus.gov/lab-tests/herpes-hsv-test/ |
| measles_igg | Measles IgG antibody | serology | MedlinePlus: Measles (Rubeola) Antibody Test: https://medlineplus.gov/lab-tests/measles-and-mumps-tests/ |
| varicella_igg | Varicella (VZV) IgG antibody | serology | MedlinePlus: Varicella (Chickenpox) Tests: https://medlineplus.gov/lab-tests/varicella-chickenpox-tests/ |
| mantoux_tuberculin | Mantoux / tuberculin skin test | serology | MedlinePlus: Tuberculosis (TB) Screening: https://medlineplus.gov/lab-tests/tuberculosis-screening/; CDC: TB Testing: https://www.cdc.gov/tb/testing/ |
| widal_paratyphi_o | Widal test — Paratyphi O | serology | CDC: Typhoid and Paratyphoid Fever: https://www.cdc.gov/typhoid-fever/; WHO: Typhoid: https://www.who.int/news-room/fact-sheets/detail/typhoid |
| fecal_occult_blood | Fecal occult blood (FOBT) | stool | MedlinePlus: Fecal Occult Blood Test (FOBT): https://medlineplus.gov/lab-tests/fecal-occult-blood-test-fobt/ |
| fecal_calprotectin | Fecal calprotectin | stool | MedlinePlus: Fecal Calprotectin: https://medlineplus.gov/lab-tests/calprotectin-stool-test/ |
| h_pylori_stool_antigen | H. pylori stool antigen | stool | MedlinePlus: Helicobacter pylori (H. pylori) Tests: https://medlineplus.gov/lab-tests/h-pylori-tests/ |
| stool_ova_and_parasites | Stool ova and parasites (O&P) | stool | MedlinePlus: Stool Ova and Parasites Test: https://medlineplus.gov/lab-tests/stool-ova-and-parasites-test/ |
| stool_reducing_substances | Stool reducing substances | stool | MedlinePlus: Carbohydrates in Stool: https://medlineplus.gov/lab-tests/stool-ph-test/ |
| glucose_6_phosphate_dehydrogenase | G6PD (glucose-6-phosphate dehydrogenase) | enzymes | MedlinePlus: G6PD Test: https://medlineplus.gov/lab-tests/g6pd-test/ |
| angiotensin_converting_enzyme | ACE (angiotensin-converting enzyme) | enzymes | MedlinePlus: ACE (Angiotensin-Converting Enzyme) Test: https://medlineplus.gov/lab-tests/ace-test/ |
| aldolase | Aldolase | enzymes | MedlinePlus: Aldolase Blood Test: https://medlineplus.gov/ency/article/003566.htm |
| cholinesterase | Cholinesterase (pseudocholinesterase) | enzymes | MedlinePlus: Cholinesterase Test: https://medlineplus.gov/ency/article/003510.htm |
| five_prime_nucleotidase | 5' nucleotidase | enzymes | MedlinePlus: 5'-Nucleotidase Test: https://medlineplus.gov/ency/article/003562.htm |
| ceruloplasmin | Ceruloplasmin | enzymes | MedlinePlus: Ceruloplasmin Test: https://medlineplus.gov/lab-tests/ceruloplasmin/ |
| galectin_3 | Galectin-3 | heart | MedlinePlus: Heart Failure Markers: https://medlineplus.gov/lab-tests/bnp-test/ |
| myeloperoxidase | Myeloperoxidase (MPO) | heart | MedlinePlus: Cardiac Risk Assessment: https://medlineplus.gov/lab-tests/cardiac-risk-assessment/ |
| lp_pla2 | Lp-PLA2 (lipoprotein-associated phospholipase A2) | heart | MedlinePlus: Cardiac Risk Assessment: https://medlineplus.gov/lab-tests/cardiac-risk-assessment/ |
| glycated_albumin | Glycated albumin | blood_sugar | MedlinePlus: A1C Test: https://medlineplus.gov/lab-tests/hemoglobin-a1c-hba1c-test/ |
| fructosamine | Fructosamine | blood_sugar | MedlinePlus: A1C Test: https://medlineplus.gov/lab-tests/hemoglobin-a1c-hba1c-test/ |
| anti_gad65 | GAD antibodies (anti-GAD65) | pancreas | MedlinePlus: Diabetes Autoantibodies: https://medlineplus.gov/lab-tests/diabetes-related-autoantibodies/ |
| ia2_antibody | IA-2 antibody (islet antigen 2) | pancreas | MedlinePlus: Diabetes Autoantibodies: https://medlineplus.gov/lab-tests/diabetes-related-autoantibodies/ |
| trypsinogen | Trypsinogen / trypsin | pancreas | MedlinePlus: Trypsinogen / Immunoreactive Trypsin: https://medlineplus.gov/ency/article/003560.htm |
| sperm_count | Sperm count | semen | MedlinePlus: Semen Analysis: https://medlineplus.gov/lab-tests/semen-analysis/ |
| sperm_motility | Sperm motility | semen | MedlinePlus: Semen Analysis: https://medlineplus.gov/lab-tests/semen-analysis/ |
| sperm_morphology | Sperm morphology | semen | MedlinePlus: Semen Analysis: https://medlineplus.gov/lab-tests/semen-analysis/ |
| specific_ige | Specific IgE (allergen-specific) | inflammation_immunity | MedlinePlus: Allergy Blood Test: https://medlineplus.gov/lab-tests/allergy-blood-test/ |
| tryptase | Tryptase | inflammation_immunity | MedlinePlus: Tryptase Test: https://medlineplus.gov/ency/article/007274.htm |
| beta_2_microglobulin | Beta-2 microglobulin | kidneys | MedlinePlus: Beta-2 Microglobulin (B2M) Tumor Marker Test: https://medlineplus.gov/lab-tests/beta-2-microglobulin-b2m-tumor-marker-test/ |

### Source URLs referenced by explanation files

- https://medlineplus.gov/ency/article/003510.htm  (MedlinePlus: Cholinesterase Test)
- https://medlineplus.gov/ency/article/003560.htm  (MedlinePlus: Trypsinogen / Immunoreactive Trypsin)
- https://medlineplus.gov/ency/article/003562.htm  (MedlinePlus: 5'-Nucleotidase Test)
- https://medlineplus.gov/ency/article/003566.htm  (MedlinePlus: Aldolase Blood Test)
- https://medlineplus.gov/ency/article/007274.htm  (MedlinePlus: Tryptase Test)
- https://medlineplus.gov/lab-tests/ace-test/  (MedlinePlus: ACE (Angiotensin-Converting Enzyme) Test)
- https://medlineplus.gov/lab-tests/anca-vasculitis/  (MedlinePlus: ANCA / Vasculitis Autoantibodies)
- https://medlineplus.gov/lab-tests/antiphospholipid-antibodies/  (MedlinePlus: Antiphospholipid Antibodies)
- https://medlineplus.gov/lab-tests/aso-antistreptolysin-o-test/  (MedlinePlus: ASO (Antistreptolysin O) Test)
- https://medlineplus.gov/lab-tests/beta-2-microglobulin-b2m-tumor-marker-test/  (MedlinePlus: Beta-2 Microglobulin (B2M) Tumor Marker Test)
- https://medlineplus.gov/lab-tests/bnp-test/  (MedlinePlus: Heart Failure Markers)
- https://medlineplus.gov/lab-tests/calprotectin-stool-test/  (MedlinePlus: Fecal Calprotectin)
- https://medlineplus.gov/lab-tests/cardiac-risk-assessment/  (MedlinePlus: Cardiac Risk Assessment)
- https://medlineplus.gov/lab-tests/ceruloplasmin/  (MedlinePlus: Ceruloplasmin Test)
- https://medlineplus.gov/lab-tests/complement-blood-test/  (MedlinePlus: Complement Test)
- https://medlineplus.gov/lab-tests/diabetes-related-autoantibodies/  (MedlinePlus: Diabetes Autoantibodies)
- https://medlineplus.gov/lab-tests/fecal-occult-blood-test-fobt/  (MedlinePlus: Fecal Occult Blood Test (FOBT))
- https://medlineplus.gov/lab-tests/g6pd-test/  (MedlinePlus: G6PD Test)
- https://medlineplus.gov/lab-tests/herpes-hsv-test/  (MedlinePlus: Herpes (HSV) Test)
- https://medlineplus.gov/lab-tests/hla-b27/  (MedlinePlus: HLA-B27)
- https://medlineplus.gov/lab-tests/measles-and-mumps-tests/  (MedlinePlus: Measles (Rubeola) Antibody Test)
- https://medlineplus.gov/lab-tests/rubella-test/  (MedlinePlus: Rubella Test)
- https://medlineplus.gov/lab-tests/semen-analysis/  (MedlinePlus: Semen Analysis)
- https://medlineplus.gov/lab-tests/stool-ova-and-parasites-test/  (MedlinePlus: Stool Ova and Parasites Test)
- https://medlineplus.gov/lab-tests/stool-ph-test/  (MedlinePlus: Carbohydrates in Stool)
- https://medlineplus.gov/lab-tests/t3-test/  (MedlinePlus: T3 Test)
- https://medlineplus.gov/lab-tests/thyroglobulin/  (MedlinePlus: Thyroglobulin)
- https://medlineplus.gov/lab-tests/thyroid-antibodies/  (MedlinePlus: Thyroid Antibodies)
- https://medlineplus.gov/lab-tests/tuberculosis-screening/  (MedlinePlus: Tuberculosis (TB) Screening)
- https://medlineplus.gov/lab-tests/varicella-chickenpox-tests/  (MedlinePlus: Varicella (Chickenpox) Tests)
- https://www.cdc.gov/tb/testing/  (CDC: TB Testing)


## Batch 4: drug monitoring, CSF, body fluids, bone markers, endocrine, cancer, hemoglobin studies, ABG, misc (added 2026-10-06)

| normalizedTerm | displayName | group | sources |
|---|---|---|---|
| digoxin | Digoxin level | drug_monitoring | MedlinePlus: Digoxin Level Test: https://medlineplus.gov/lab-tests/digoxin-level-test/ |
| lithium | Lithium level | drug_monitoring | MedlinePlus: Lithium Blood Test: https://medlineplus.gov/lab-tests/lithium-blood-test/ |
| phenytoin | Phenytoin level | drug_monitoring | MedlinePlus: Phenytoin (Dilantin) Level Test: https://medlineplus.gov/lab-tests/phenytoin-dilantin-level-test/ |
| valproic_acid | Valproic acid level | drug_monitoring | MedlinePlus: Valproic Acid Level Test: https://medlineplus.gov/lab-tests/valproic-acid-level-test/ |
| carbamazepine | Carbamazepine level | drug_monitoring | MedlinePlus: Carbamazepine (Tegretol) Level Test: https://medlineplus.gov/lab-tests/carbamazepine-tegretol-level-test/ |
| methotrexate | Methotrexate level | drug_monitoring | MedlinePlus: Methotrexate Level: https://medlineplus.gov/lab-tests/methotrexate-level/ |
| vancomycin | Vancomycin level | drug_monitoring | MedlinePlus: Vancomycin Level Test: https://medlineplus.gov/lab-tests/vancomycin-level-test/ |
| theophylline | Theophylline level | drug_monitoring | MedlinePlus: Theophylline Test: https://medlineplus.gov/lab-tests/theophylline-test/ |
| tacrolimus | Tacrolimus level | drug_monitoring | MedlinePlus: Tacrolimus Level Test: https://medlineplus.gov/lab-tests/tacrolimus-level-test/ |
| cyclosporine | Cyclosporine level | drug_monitoring | MedlinePlus: Cyclosporine Level Test: https://medlineplus.gov/lab-tests/cyclosporine-level-test/ |
| csf_protein | CSF protein | csf | MedlinePlus: Cerebrospinal Fluid (CSF) Analysis: https://medlineplus.gov/lab-tests/cerebrospinal-fluid-csf-analysis/ |
| csf_glucose | CSF glucose | csf | MedlinePlus: Cerebrospinal Fluid (CSF) Analysis: https://medlineplus.gov/lab-tests/cerebrospinal-fluid-csf-analysis/ |
| csf_cell_count | CSF cell count | csf | MedlinePlus: Cerebrospinal Fluid (CSF) Analysis: https://medlineplus.gov/lab-tests/cerebrospinal-fluid-csf-analysis/ |
| csf_oligoclonal_bands | CSF oligoclonal bands | csf | MedlinePlus: Cerebrospinal Fluid (CSF) Analysis: https://medlineplus.gov/lab-tests/cerebrospinal-fluid-csf-analysis/ |
| fluid_protein | Fluid protein | body_fluid | MedlinePlus: Pleural Fluid Analysis: https://medlineplus.gov/lab-tests/pleural-fluid-analysis/ |
| fluid_ldh | Fluid LDH | body_fluid | MedlinePlus: Pleural Fluid Analysis: https://medlineplus.gov/lab-tests/pleural-fluid-analysis/ |
| fluid_albumin | Fluid albumin | body_fluid | MedlinePlus: Pleural Fluid Analysis: https://medlineplus.gov/lab-tests/pleural-fluid-analysis/ |
| serum_ascites_albumin_gradient | SAAG (serum-ascites albumin gradient) | body_fluid | MedlinePlus: Peritoneal Fluid Analysis: https://medlineplus.gov/lab-tests/peritoneal-fluid-analysis/ |
| fluid_cell_count | Fluid cell count | body_fluid | MedlinePlus: Pleural Fluid Analysis: https://medlineplus.gov/lab-tests/pleural-fluid-analysis/ |
| immature_granulocytes | Immature granulocytes | blood_count | MedlinePlus: Complete Blood Count (CBC): https://medlineplus.gov/lab-tests/complete-blood-count-cbc/ |
| nucleated_rbc | Nucleated RBC (nRBC) | blood_count | MedlinePlus: Complete Blood Count (CBC): https://medlineplus.gov/lab-tests/complete-blood-count-cbc/ |
| band_neutrophils | Band neutrophils (bands) | blood_count | MedlinePlus: Complete Blood Count (CBC): https://medlineplus.gov/lab-tests/complete-blood-count-cbc/ |
| atypical_lymphocytes | Atypical lymphocytes | blood_count | MedlinePlus: Complete Blood Count (CBC): https://medlineplus.gov/lab-tests/complete-blood-count-cbc/ |
| anti_xa | Anti-Xa level | clotting | MedlinePlus: Blood Clotting Tests (PTT and related): https://medlineplus.gov/lab-tests/partial-thromboplastin-time-ptt-test/ |
| protein_c | Protein C | clotting | MedlinePlus: Protein C and Protein S Tests: https://medlineplus.gov/lab-tests/protein-c-and-protein-s-tests/ |
| protein_s | Protein S | clotting | MedlinePlus: Protein C and Protein S Tests: https://medlineplus.gov/lab-tests/protein-c-and-protein-s-tests/ |
| antithrombin_iii | Antithrombin III | clotting | MedlinePlus: Antithrombin Activity and Antigen Tests: https://medlineplus.gov/lab-tests/antithrombin-test/ |
| mixing_study | Mixing study | clotting | MedlinePlus: Partial Thromboplastin Time (PTT) Test: https://medlineplus.gov/lab-tests/partial-thromboplastin-time-ptt-test/ |
| vitamin_d_125_dihydroxy | Vitamin D, 1,25-dihydroxy (calcitriol) | bone_markers | MedlinePlus: Vitamin D Test: https://medlineplus.gov/lab-tests/vitamin-d-test/ |
| deoxypyridinoline | Deoxypyridinoline (DPD) | bone_markers | MedlinePlus: Bone Mineral Density and bone health tests: https://medlineplus.gov/lab-tests/bone-mineral-density-test/ |
| osteocalcin | Osteocalcin | bone_markers | MedlinePlus: Bone Mineral Density and bone health tests: https://medlineplus.gov/lab-tests/bone-mineral-density-test/ |
| ctx_c_telopeptide | CTX (C-telopeptide) | bone_markers | MedlinePlus: Bone Mineral Density and bone health tests: https://medlineplus.gov/lab-tests/bone-mineral-density-test/ |
| p1np | P1NP (procollagen I N-propeptide) | bone_markers | MedlinePlus: Bone Mineral Density and bone health tests: https://medlineplus.gov/lab-tests/bone-mineral-density-test/ |
| free_testosterone | Testosterone, free | hormones | MedlinePlus: Testosterone Levels Test: https://medlineplus.gov/lab-tests/testosterone-levels-test/ |
| dhea_s | DHEA-S (dehydroepiandrosterone sulfate) | hormones | MedlinePlus: DHEA Sulfate Test: https://medlineplus.gov/lab-tests/dhea-sulfate-test/ |
| androstenedione | Androstenedione | hormones | MedlinePlus: Androstenedione (encyclopedia): https://medlineplus.gov/ency/article/003721.htm |
| seventeen_oh_progesterone | 17-OH progesterone | hormones | MedlinePlus: 17-Hydroxyprogesterone (encyclopedia): https://medlineplus.gov/ency/article/003713.htm |
| igf_1 | IGF-1 (insulin-like growth factor 1) | hormones | MedlinePlus: IGF-1 (Insulin-like Growth Factor 1) Test: https://medlineplus.gov/lab-tests/igf-1-insulin-like-growth-factor-1-test/ |
| he4 | HE4 (human epididymis protein 4) | tumor_markers | NCI: Tumor Markers Fact Sheet: https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-markers-fact-sheet |
| chromogranin_a | Chromogranin A | tumor_markers | NCI: Tumor Markers Fact Sheet: https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-markers-fact-sheet |
| neuron_specific_enolase | NSE (neuron-specific enolase) | tumor_markers | NCI: Tumor Markers Fact Sheet: https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-markers-fact-sheet |
| s_100_protein | S-100 protein | tumor_markers | NCI: Tumor Markers Fact Sheet: https://www.cancer.gov/about-cancer/diagnosis-staging/diagnosis/tumor-markers-fact-sheet |
| hemoglobin_electrophoresis | Hemoglobin electrophoresis | genetic_hemoglobin | MedlinePlus: Hemoglobin Electrophoresis: https://medlineplus.gov/lab-tests/hemoglobin-electrophoresis/ |
| hemoglobin_f | Hemoglobin F (fetal hemoglobin) | genetic_hemoglobin | MedlinePlus: Hemoglobin Electrophoresis: https://medlineplus.gov/lab-tests/hemoglobin-electrophoresis/ |
| hemoglobin_s | Hemoglobin S (sickle hemoglobin) | genetic_hemoglobin | MedlinePlus: Sickle Cell Tests: https://medlineplus.gov/lab-tests/sickle-cell-tests/ |
| thalassemia_screen | Thalassemia screen | genetic_hemoglobin | MedlinePlus: Thalassemia (overview): https://medlineplus.gov/thalassemia.html |
| base_excess | Base excess | lungs | MedlinePlus: Blood Gases Test: https://medlineplus.gov/lab-tests/blood-gases/ |
| anion_gap | Anion gap | lungs | MedlinePlus: Electrolyte Panel: https://medlineplus.gov/lab-tests/electrolyte-panel/ |
| a_a_gradient | A-a gradient (alveolar-arterial) | lungs | MedlinePlus: Blood Gases Test: https://medlineplus.gov/lab-tests/blood-gases/ |
| blood_type_rh | Blood type / Rh | blood_count | MedlinePlus: Blood Typing: https://medlineplus.gov/lab-tests/blood-typing/ |
| direct_coombs | Direct Coombs test (DAT) | blood_count | MedlinePlus: Coombs Test: https://medlineplus.gov/lab-tests/coombs-test/ |
| indirect_coombs | Indirect Coombs test (IAT) | blood_count | MedlinePlus: Coombs Test: https://medlineplus.gov/lab-tests/coombs-test/ |
| reticulocyte_production_index | Reticulocyte production index (RPI) | blood_count | MedlinePlus: Reticulocyte Count: https://medlineplus.gov/lab-tests/reticulocyte-count/ |

### Source URLs referenced by these explanation files

- https://medlineplus.gov/ency/article/003713.htm  (MedlinePlus: 17-Hydroxyprogesterone (encyclopedia))
- https://medlineplus.gov/ency/article/003721.htm  (MedlinePlus: Androstenedione (encyclopedia))
- https://medlineplus.gov/lab-tests/antithrombin-test/  (MedlinePlus: Antithrombin Activity and Antigen Tests)
- https://medlineplus.gov/lab-tests/blood-gases/  (MedlinePlus: Blood Gases Test)
- https://medlineplus.gov/lab-tests/blood-typing/  (MedlinePlus: Blood Typing)
- https://medlineplus.gov/lab-tests/bone-mineral-density-test/  (MedlinePlus: Bone Mineral Density and bone health tests)
- https://medlineplus.gov/lab-tests/carbamazepine-tegretol-level-test/  (MedlinePlus: Carbamazepine (Tegretol) Level Test)
- https://medlineplus.gov/lab-tests/cerebrospinal-fluid-csf-analysis/  (MedlinePlus: Cerebrospinal Fluid (CSF) Analysis)
- https://medlineplus.gov/lab-tests/coombs-test/  (MedlinePlus: Coombs Test)
- https://medlineplus.gov/lab-tests/cyclosporine-level-test/  (MedlinePlus: Cyclosporine Level Test)
- https://medlineplus.gov/lab-tests/dhea-sulfate-test/  (MedlinePlus: DHEA Sulfate Test)
- https://medlineplus.gov/lab-tests/digoxin-level-test/  (MedlinePlus: Digoxin Level Test)
- https://medlineplus.gov/lab-tests/hemoglobin-electrophoresis/  (MedlinePlus: Hemoglobin Electrophoresis)
- https://medlineplus.gov/lab-tests/igf-1-insulin-like-growth-factor-1-test/  (MedlinePlus: IGF-1 (Insulin-like Growth Factor 1) Test)
- https://medlineplus.gov/lab-tests/lithium-blood-test/  (MedlinePlus: Lithium Blood Test)
- https://medlineplus.gov/lab-tests/methotrexate-level/  (MedlinePlus: Methotrexate Level)
- https://medlineplus.gov/lab-tests/peritoneal-fluid-analysis/  (MedlinePlus: Peritoneal Fluid Analysis)
- https://medlineplus.gov/lab-tests/phenytoin-dilantin-level-test/  (MedlinePlus: Phenytoin (Dilantin) Level Test)
- https://medlineplus.gov/lab-tests/pleural-fluid-analysis/  (MedlinePlus: Pleural Fluid Analysis)
- https://medlineplus.gov/lab-tests/protein-c-and-protein-s-tests/  (MedlinePlus: Protein C and Protein S Tests)
- https://medlineplus.gov/lab-tests/sickle-cell-tests/  (MedlinePlus: Sickle Cell Tests)
- https://medlineplus.gov/lab-tests/tacrolimus-level-test/  (MedlinePlus: Tacrolimus Level Test)
- https://medlineplus.gov/lab-tests/theophylline-test/  (MedlinePlus: Theophylline Test)
- https://medlineplus.gov/lab-tests/valproic-acid-level-test/  (MedlinePlus: Valproic Acid Level Test)
- https://medlineplus.gov/lab-tests/vancomycin-level-test/  (MedlinePlus: Vancomycin Level Test)
- https://medlineplus.gov/thalassemia.html  (MedlinePlus: Thalassemia (overview))
