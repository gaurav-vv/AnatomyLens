/**
 * Curated explanations (AGENTS.md Section 108), keyed by normalized term.
 * Relative imports on purpose: the chat Worker (worker/) bundles this file
 * too, so the app and the Worker always use the same curated text.
 */
// Imports are listed explicitly (one per file) so the Worker bundler includes them.
import x_a_a_gradient from "../../data/medical/explanations/a_a_gradient.json";
import x_acth from "../../data/medical/explanations/acth.json";
import x_activated_partial_thromboplastin_time from "../../data/medical/explanations/activated_partial_thromboplastin_time.json";
import x_alanine_aminotransferase from "../../data/medical/explanations/alanine_aminotransferase.json";
import x_albumin from "../../data/medical/explanations/albumin.json";
import x_albumin_globulin_ratio from "../../data/medical/explanations/albumin_globulin_ratio.json";
import x_aldolase from "../../data/medical/explanations/aldolase.json";
import x_aldosterone from "../../data/medical/explanations/aldosterone.json";
import x_alkaline_phosphatase from "../../data/medical/explanations/alkaline_phosphatase.json";
import x_alpha_fetoprotein from "../../data/medical/explanations/alpha_fetoprotein.json";
import x_ammonia from "../../data/medical/explanations/ammonia.json";
import x_amylase from "../../data/medical/explanations/amylase.json";
import x_anca_antibody from "../../data/medical/explanations/anca_antibody.json";
import x_androstenedione from "../../data/medical/explanations/androstenedione.json";
import x_angiotensin_converting_enzyme from "../../data/medical/explanations/angiotensin_converting_enzyme.json";
import x_anion_gap from "../../data/medical/explanations/anion_gap.json";
import x_anti_ccp from "../../data/medical/explanations/anti_ccp.json";
import x_anti_dsdna_antibody from "../../data/medical/explanations/anti_dsdna_antibody.json";
import x_anti_gad65 from "../../data/medical/explanations/anti_gad65.json";
import x_anti_hcv from "../../data/medical/explanations/anti_hcv.json";
import x_anti_nuclear_antibody from "../../data/medical/explanations/anti_nuclear_antibody.json";
import x_anti_smith_antibody from "../../data/medical/explanations/anti_smith_antibody.json";
import x_anti_ssa_ro_antibody from "../../data/medical/explanations/anti_ssa_ro_antibody.json";
import x_anti_ssb_la_antibody from "../../data/medical/explanations/anti_ssb_la_antibody.json";
import x_anti_thyroglobulin_antibody from "../../data/medical/explanations/anti_thyroglobulin_antibody.json";
import x_anti_tpo_antibody from "../../data/medical/explanations/anti_tpo_antibody.json";
import x_anti_xa from "../../data/medical/explanations/anti_xa.json";
import x_anticardiolipin_igg from "../../data/medical/explanations/anticardiolipin_igg.json";
import x_anticardiolipin_igm from "../../data/medical/explanations/anticardiolipin_igm.json";
import x_antistreptolysin_o from "../../data/medical/explanations/antistreptolysin_o.json";
import x_antithrombin_iii from "../../data/medical/explanations/antithrombin_iii.json";
import x_apolipoprotein_b from "../../data/medical/explanations/apolipoprotein_b.json";
import x_arterial_pco2 from "../../data/medical/explanations/arterial_pco2.json";
import x_arterial_ph from "../../data/medical/explanations/arterial_ph.json";
import x_arterial_po2 from "../../data/medical/explanations/arterial_po2.json";
import x_aspartate_aminotransferase from "../../data/medical/explanations/aspartate_aminotransferase.json";
import x_ast_alt_ratio from "../../data/medical/explanations/ast_alt_ratio.json";
import x_atherogenic_index_of_plasma from "../../data/medical/explanations/atherogenic_index_of_plasma.json";
import x_atypical_lymphocytes from "../../data/medical/explanations/atypical_lymphocytes.json";
import x_band_neutrophils from "../../data/medical/explanations/band_neutrophils.json";
import x_base_excess from "../../data/medical/explanations/base_excess.json";
import x_basophils from "../../data/medical/explanations/basophils.json";
import x_beta_2_microglobulin from "../../data/medical/explanations/beta_2_microglobulin.json";
import x_bicarbonate from "../../data/medical/explanations/bicarbonate.json";
import x_bilirubin_direct from "../../data/medical/explanations/bilirubin_direct.json";
import x_bilirubin_indirect from "../../data/medical/explanations/bilirubin_indirect.json";
import x_bilirubin_total from "../../data/medical/explanations/bilirubin_total.json";
import x_blood_type_rh from "../../data/medical/explanations/blood_type_rh.json";
import x_blood_urea_nitrogen from "../../data/medical/explanations/blood_urea_nitrogen.json";
import x_bnp from "../../data/medical/explanations/bnp.json";
import x_c_peptide from "../../data/medical/explanations/c_peptide.json";
import x_c_reactive_protein from "../../data/medical/explanations/c_reactive_protein.json";
import x_ca_15_3 from "../../data/medical/explanations/ca_15_3.json";
import x_ca_19_9 from "../../data/medical/explanations/ca_19_9.json";
import x_calcitonin from "../../data/medical/explanations/calcitonin.json";
import x_calcium from "../../data/medical/explanations/calcium.json";
import x_carbamazepine from "../../data/medical/explanations/carbamazepine.json";
import x_carcinoembryonic_antigen from "../../data/medical/explanations/carcinoembryonic_antigen.json";
import x_cardiac_troponin_i from "../../data/medical/explanations/cardiac_troponin_i.json";
import x_cardiac_troponin_t from "../../data/medical/explanations/cardiac_troponin_t.json";
import x_ceruloplasmin from "../../data/medical/explanations/ceruloplasmin.json";
import x_chikungunya_igm from "../../data/medical/explanations/chikungunya_igm.json";
import x_chloride from "../../data/medical/explanations/chloride.json";
import x_cholesterol_hdl_ratio from "../../data/medical/explanations/cholesterol_hdl_ratio.json";
import x_cholesterol_total from "../../data/medical/explanations/cholesterol_total.json";
import x_cholinesterase from "../../data/medical/explanations/cholinesterase.json";
import x_chromogranin_a from "../../data/medical/explanations/chromogranin_a.json";
import x_cmv_igg from "../../data/medical/explanations/cmv_igg.json";
import x_cmv_igm from "../../data/medical/explanations/cmv_igm.json";
import x_complement_c3 from "../../data/medical/explanations/complement_c3.json";
import x_complement_c4 from "../../data/medical/explanations/complement_c4.json";
import x_complement_ch50 from "../../data/medical/explanations/complement_ch50.json";
import x_copper from "../../data/medical/explanations/copper.json";
import x_cortisol from "../../data/medical/explanations/cortisol.json";
import x_covid_19_antigen from "../../data/medical/explanations/covid_19_antigen.json";
import x_creatine_kinase from "../../data/medical/explanations/creatine_kinase.json";
import x_creatine_kinase_mb from "../../data/medical/explanations/creatine_kinase_mb.json";
import x_creatinine from "../../data/medical/explanations/creatinine.json";
import x_csf_cell_count from "../../data/medical/explanations/csf_cell_count.json";
import x_csf_glucose from "../../data/medical/explanations/csf_glucose.json";
import x_csf_oligoclonal_bands from "../../data/medical/explanations/csf_oligoclonal_bands.json";
import x_csf_protein from "../../data/medical/explanations/csf_protein.json";
import x_ctx_c_telopeptide from "../../data/medical/explanations/ctx_c_telopeptide.json";
import x_cyclosporine from "../../data/medical/explanations/cyclosporine.json";
import x_cystatin_c from "../../data/medical/explanations/cystatin_c.json";
import x_d_dimer from "../../data/medical/explanations/d_dimer.json";
import x_dengue_igg from "../../data/medical/explanations/dengue_igg.json";
import x_dengue_igm from "../../data/medical/explanations/dengue_igm.json";
import x_dengue_ns1 from "../../data/medical/explanations/dengue_ns1.json";
import x_deoxypyridinoline from "../../data/medical/explanations/deoxypyridinoline.json";
import x_dhea_s from "../../data/medical/explanations/dhea_s.json";
import x_diastolic_blood_pressure from "../../data/medical/explanations/diastolic_blood_pressure.json";
import x_digoxin from "../../data/medical/explanations/digoxin.json";
import x_direct_coombs from "../../data/medical/explanations/direct_coombs.json";
import x_ebv_vca_igm from "../../data/medical/explanations/ebv_vca_igm.json";
import x_eosinophils from "../../data/medical/explanations/eosinophils.json";
import x_erythrocyte_sedimentation_rate from "../../data/medical/explanations/erythrocyte_sedimentation_rate.json";
import x_estimated_average_glucose from "../../data/medical/explanations/estimated_average_glucose.json";
import x_estimated_glomerular_filtration_rate from "../../data/medical/explanations/estimated_glomerular_filtration_rate.json";
import x_fecal_calprotectin from "../../data/medical/explanations/fecal_calprotectin.json";
import x_fecal_occult_blood from "../../data/medical/explanations/fecal_occult_blood.json";
import x_ferritin from "../../data/medical/explanations/ferritin.json";
import x_fibrinogen from "../../data/medical/explanations/fibrinogen.json";
import x_five_prime_nucleotidase from "../../data/medical/explanations/five_prime_nucleotidase.json";
import x_fluid_albumin from "../../data/medical/explanations/fluid_albumin.json";
import x_fluid_cell_count from "../../data/medical/explanations/fluid_cell_count.json";
import x_fluid_ldh from "../../data/medical/explanations/fluid_ldh.json";
import x_fluid_protein from "../../data/medical/explanations/fluid_protein.json";
import x_folate from "../../data/medical/explanations/folate.json";
import x_follicle_stimulating_hormone from "../../data/medical/explanations/follicle_stimulating_hormone.json";
import x_free_testosterone from "../../data/medical/explanations/free_testosterone.json";
import x_fructosamine from "../../data/medical/explanations/fructosamine.json";
import x_galectin_3 from "../../data/medical/explanations/galectin_3.json";
import x_gamma_glutamyl_transferase from "../../data/medical/explanations/gamma_glutamyl_transferase.json";
import x_globulin from "../../data/medical/explanations/globulin.json";
import x_glucose_6_phosphate_dehydrogenase from "../../data/medical/explanations/glucose_6_phosphate_dehydrogenase.json";
import x_glucose_fasting from "../../data/medical/explanations/glucose_fasting.json";
import x_glucose_post_prandial from "../../data/medical/explanations/glucose_post_prandial.json";
import x_glucose_random from "../../data/medical/explanations/glucose_random.json";
import x_glycated_albumin from "../../data/medical/explanations/glycated_albumin.json";
import x_growth_hormone from "../../data/medical/explanations/growth_hormone.json";
import x_h_pylori_igg from "../../data/medical/explanations/h_pylori_igg.json";
import x_h_pylori_stool_antigen from "../../data/medical/explanations/h_pylori_stool_antigen.json";
import x_haptoglobin from "../../data/medical/explanations/haptoglobin.json";
import x_hbcab_igg from "../../data/medical/explanations/hbcab_igg.json";
import x_hbcab_igm from "../../data/medical/explanations/hbcab_igm.json";
import x_hbeab from "../../data/medical/explanations/hbeab.json";
import x_hbeag from "../../data/medical/explanations/hbeag.json";
import x_hbsab from "../../data/medical/explanations/hbsab.json";
import x_hbsag from "../../data/medical/explanations/hbsag.json";
import x_hdl_cholesterol from "../../data/medical/explanations/hdl_cholesterol.json";
import x_he4 from "../../data/medical/explanations/he4.json";
import x_hematocrit from "../../data/medical/explanations/hematocrit.json";
import x_hemoglobin from "../../data/medical/explanations/hemoglobin.json";
import x_hemoglobin_a1c from "../../data/medical/explanations/hemoglobin_a1c.json";
import x_hemoglobin_electrophoresis from "../../data/medical/explanations/hemoglobin_electrophoresis.json";
import x_hemoglobin_f from "../../data/medical/explanations/hemoglobin_f.json";
import x_hemoglobin_s from "../../data/medical/explanations/hemoglobin_s.json";
import x_hiv_antibody from "../../data/medical/explanations/hiv_antibody.json";
import x_hiv_combo from "../../data/medical/explanations/hiv_combo.json";
import x_hla_b27 from "../../data/medical/explanations/hla_b27.json";
import x_homocysteine from "../../data/medical/explanations/homocysteine.json";
import x_hs_c_reactive_protein from "../../data/medical/explanations/hs_c_reactive_protein.json";
import x_hsv_1_igg from "../../data/medical/explanations/hsv_1_igg.json";
import x_hsv_2_igg from "../../data/medical/explanations/hsv_2_igg.json";
import x_ia2_antibody from "../../data/medical/explanations/ia2_antibody.json";
import x_igf_1 from "../../data/medical/explanations/igf_1.json";
import x_immature_granulocytes from "../../data/medical/explanations/immature_granulocytes.json";
import x_immunoglobulin_a from "../../data/medical/explanations/immunoglobulin_a.json";
import x_immunoglobulin_e from "../../data/medical/explanations/immunoglobulin_e.json";
import x_immunoglobulin_g from "../../data/medical/explanations/immunoglobulin_g.json";
import x_immunoglobulin_m from "../../data/medical/explanations/immunoglobulin_m.json";
import x_indirect_coombs from "../../data/medical/explanations/indirect_coombs.json";
import x_insulin from "../../data/medical/explanations/insulin.json";
import x_international_normalized_ratio from "../../data/medical/explanations/international_normalized_ratio.json";
import x_lactate from "../../data/medical/explanations/lactate.json";
import x_lactate_dehydrogenase from "../../data/medical/explanations/lactate_dehydrogenase.json";
import x_ldl_cholesterol from "../../data/medical/explanations/ldl_cholesterol.json";
import x_ldl_hdl_ratio from "../../data/medical/explanations/ldl_hdl_ratio.json";
import x_leptospira_igm from "../../data/medical/explanations/leptospira_igm.json";
import x_lipase from "../../data/medical/explanations/lipase.json";
import x_lipoprotein_a from "../../data/medical/explanations/lipoprotein_a.json";
import x_lithium from "../../data/medical/explanations/lithium.json";
import x_lp_pla2 from "../../data/medical/explanations/lp_pla2.json";
import x_lupus_anticoagulant from "../../data/medical/explanations/lupus_anticoagulant.json";
import x_luteinizing_hormone from "../../data/medical/explanations/luteinizing_hormone.json";
import x_lymphocytes from "../../data/medical/explanations/lymphocytes.json";
import x_magnesium from "../../data/medical/explanations/magnesium.json";
import x_malaria_antigen from "../../data/medical/explanations/malaria_antigen.json";
import x_mantoux_tuberculin from "../../data/medical/explanations/mantoux_tuberculin.json";
import x_mean_corpuscular_hemoglobin from "../../data/medical/explanations/mean_corpuscular_hemoglobin.json";
import x_mean_corpuscular_hemoglobin_concentration from "../../data/medical/explanations/mean_corpuscular_hemoglobin_concentration.json";
import x_mean_corpuscular_volume from "../../data/medical/explanations/mean_corpuscular_volume.json";
import x_mean_platelet_volume from "../../data/medical/explanations/mean_platelet_volume.json";
import x_measles_igg from "../../data/medical/explanations/measles_igg.json";
import x_methotrexate from "../../data/medical/explanations/methotrexate.json";
import x_mixing_study from "../../data/medical/explanations/mixing_study.json";
import x_monocytes from "../../data/medical/explanations/monocytes.json";
import x_myeloperoxidase from "../../data/medical/explanations/myeloperoxidase.json";
import x_neuron_specific_enolase from "../../data/medical/explanations/neuron_specific_enolase.json";
import x_neutrophil_lymphocyte_ratio from "../../data/medical/explanations/neutrophil_lymphocyte_ratio.json";
import x_neutrophils from "../../data/medical/explanations/neutrophils.json";
import x_non_hdl_cholesterol from "../../data/medical/explanations/non_hdl_cholesterol.json";
import x_nt_probnp from "../../data/medical/explanations/nt_probnp.json";
import x_nucleated_rbc from "../../data/medical/explanations/nucleated_rbc.json";
import x_osmolality_serum from "../../data/medical/explanations/osmolality_serum.json";
import x_osmolality_unspecified from "../../data/medical/explanations/osmolality_unspecified.json";
import x_osmolality_urine from "../../data/medical/explanations/osmolality_urine.json";
import x_osteocalcin from "../../data/medical/explanations/osteocalcin.json";
import x_oxygen_saturation from "../../data/medical/explanations/oxygen_saturation.json";
import x_p1np from "../../data/medical/explanations/p1np.json";
import x_parathyroid_hormone from "../../data/medical/explanations/parathyroid_hormone.json";
import x_peak_expiratory_flow from "../../data/medical/explanations/peak_expiratory_flow.json";
import x_phenytoin from "../../data/medical/explanations/phenytoin.json";
import x_phosphorus from "../../data/medical/explanations/phosphorus.json";
import x_platelet_count from "../../data/medical/explanations/platelet_count.json";
import x_platelet_distribution_width from "../../data/medical/explanations/platelet_distribution_width.json";
import x_potassium from "../../data/medical/explanations/potassium.json";
import x_procalcitonin from "../../data/medical/explanations/procalcitonin.json";
import x_prolactin from "../../data/medical/explanations/prolactin.json";
import x_prostate_specific_antigen_free from "../../data/medical/explanations/prostate_specific_antigen_free.json";
import x_prostate_specific_antigen_total from "../../data/medical/explanations/prostate_specific_antigen_total.json";
import x_protein_c from "../../data/medical/explanations/protein_c.json";
import x_protein_s from "../../data/medical/explanations/protein_s.json";
import x_prothrombin_time from "../../data/medical/explanations/prothrombin_time.json";
import x_pulse_rate from "../../data/medical/explanations/pulse_rate.json";
import x_red_blood_cell_count from "../../data/medical/explanations/red_blood_cell_count.json";
import x_red_cell_distribution_width_cv from "../../data/medical/explanations/red_cell_distribution_width_cv.json";
import x_red_cell_distribution_width_sd from "../../data/medical/explanations/red_cell_distribution_width_sd.json";
import x_renin from "../../data/medical/explanations/renin.json";
import x_respiratory_rate from "../../data/medical/explanations/respiratory_rate.json";
import x_reticulocyte_count from "../../data/medical/explanations/reticulocyte_count.json";
import x_reticulocyte_production_index from "../../data/medical/explanations/reticulocyte_production_index.json";
import x_reverse_t3 from "../../data/medical/explanations/reverse_t3.json";
import x_rheumatoid_factor from "../../data/medical/explanations/rheumatoid_factor.json";
import x_rpr from "../../data/medical/explanations/rpr.json";
import x_rubella_igg from "../../data/medical/explanations/rubella_igg.json";
import x_rubella_igm from "../../data/medical/explanations/rubella_igm.json";
import x_s_100_protein from "../../data/medical/explanations/s_100_protein.json";
import x_sars_cov_2_antibody from "../../data/medical/explanations/sars_cov_2_antibody.json";
import x_selenium from "../../data/medical/explanations/selenium.json";
import x_serum_ascites_albumin_gradient from "../../data/medical/explanations/serum_ascites_albumin_gradient.json";
import x_serum_iron from "../../data/medical/explanations/serum_iron.json";
import x_seventeen_oh_progesterone from "../../data/medical/explanations/seventeen_oh_progesterone.json";
import x_sex_hormone_binding_globulin from "../../data/medical/explanations/sex_hormone_binding_globulin.json";
import x_sodium from "../../data/medical/explanations/sodium.json";
import x_specific_ige from "../../data/medical/explanations/specific_ige.json";
import x_sperm_count from "../../data/medical/explanations/sperm_count.json";
import x_sperm_morphology from "../../data/medical/explanations/sperm_morphology.json";
import x_sperm_motility from "../../data/medical/explanations/sperm_motility.json";
import x_stool_ova_and_parasites from "../../data/medical/explanations/stool_ova_and_parasites.json";
import x_stool_reducing_substances from "../../data/medical/explanations/stool_reducing_substances.json";
import x_systolic_blood_pressure from "../../data/medical/explanations/systolic_blood_pressure.json";
import x_tacrolimus from "../../data/medical/explanations/tacrolimus.json";
import x_testosterone_total from "../../data/medical/explanations/testosterone_total.json";
import x_thalassemia_screen from "../../data/medical/explanations/thalassemia_screen.json";
import x_theophylline from "../../data/medical/explanations/theophylline.json";
import x_thyroglobulin from "../../data/medical/explanations/thyroglobulin.json";
import x_thyroid_stimulating_hormone from "../../data/medical/explanations/thyroid_stimulating_hormone.json";
import x_thyroxine_free from "../../data/medical/explanations/thyroxine_free.json";
import x_thyroxine_total from "../../data/medical/explanations/thyroxine_total.json";
import x_total_iron_binding_capacity from "../../data/medical/explanations/total_iron_binding_capacity.json";
import x_total_protein from "../../data/medical/explanations/total_protein.json";
import x_toxoplasma_igg from "../../data/medical/explanations/toxoplasma_igg.json";
import x_toxoplasma_igm from "../../data/medical/explanations/toxoplasma_igm.json";
import x_transferrin_saturation from "../../data/medical/explanations/transferrin_saturation.json";
import x_triglycerides from "../../data/medical/explanations/triglycerides.json";
import x_triiodothyronine_free from "../../data/medical/explanations/triiodothyronine_free.json";
import x_triiodothyronine_total from "../../data/medical/explanations/triiodothyronine_total.json";
import x_trypsinogen from "../../data/medical/explanations/trypsinogen.json";
import x_tryptase from "../../data/medical/explanations/tryptase.json";
import x_urea from "../../data/medical/explanations/urea.json";
import x_uric_acid from "../../data/medical/explanations/uric_acid.json";
import x_urine_albumin_creatinine_ratio from "../../data/medical/explanations/urine_albumin_creatinine_ratio.json";
import x_urine_bilirubin from "../../data/medical/explanations/urine_bilirubin.json";
import x_urine_blood from "../../data/medical/explanations/urine_blood.json";
import x_urine_creatinine from "../../data/medical/explanations/urine_creatinine.json";
import x_urine_glucose from "../../data/medical/explanations/urine_glucose.json";
import x_urine_ketones from "../../data/medical/explanations/urine_ketones.json";
import x_urine_leukocyte_esterase from "../../data/medical/explanations/urine_leukocyte_esterase.json";
import x_urine_microalbumin from "../../data/medical/explanations/urine_microalbumin.json";
import x_urine_nitrite from "../../data/medical/explanations/urine_nitrite.json";
import x_urine_ph from "../../data/medical/explanations/urine_ph.json";
import x_urine_protein from "../../data/medical/explanations/urine_protein.json";
import x_urine_rbc from "../../data/medical/explanations/urine_rbc.json";
import x_urine_specific_gravity from "../../data/medical/explanations/urine_specific_gravity.json";
import x_urine_urobilinogen from "../../data/medical/explanations/urine_urobilinogen.json";
import x_urine_wbc from "../../data/medical/explanations/urine_wbc.json";
import x_valproic_acid from "../../data/medical/explanations/valproic_acid.json";
import x_vancomycin from "../../data/medical/explanations/vancomycin.json";
import x_varicella_igg from "../../data/medical/explanations/varicella_igg.json";
import x_vdrl from "../../data/medical/explanations/vdrl.json";
import x_vitamin_a from "../../data/medical/explanations/vitamin_a.json";
import x_vitamin_b1 from "../../data/medical/explanations/vitamin_b1.json";
import x_vitamin_b12 from "../../data/medical/explanations/vitamin_b12.json";
import x_vitamin_b6 from "../../data/medical/explanations/vitamin_b6.json";
import x_vitamin_d_125_dihydroxy from "../../data/medical/explanations/vitamin_d_125_dihydroxy.json";
import x_vitamin_d_25_hydroxy from "../../data/medical/explanations/vitamin_d_25_hydroxy.json";
import x_vitamin_e from "../../data/medical/explanations/vitamin_e.json";
import x_vitamin_k from "../../data/medical/explanations/vitamin_k.json";
import x_vldl_cholesterol from "../../data/medical/explanations/vldl_cholesterol.json";
import x_white_blood_cell_count from "../../data/medical/explanations/white_blood_cell_count.json";
import x_widal_paratyphi_o from "../../data/medical/explanations/widal_paratyphi_o.json";
import x_widal_typhi_h from "../../data/medical/explanations/widal_typhi_h.json";
import x_widal_typhi_o from "../../data/medical/explanations/widal_typhi_o.json";
import x_zinc from "../../data/medical/explanations/zinc.json";
import type { Explanation } from "./types";

const EXPLANATIONS: Record<string, Explanation> = Object.fromEntries(
  (
    [
      x_a_a_gradient,
      x_acth,
      x_activated_partial_thromboplastin_time,
      x_alanine_aminotransferase,
      x_albumin,
      x_albumin_globulin_ratio,
      x_aldolase,
      x_aldosterone,
      x_alkaline_phosphatase,
      x_alpha_fetoprotein,
      x_ammonia,
      x_amylase,
      x_anca_antibody,
      x_androstenedione,
      x_angiotensin_converting_enzyme,
      x_anion_gap,
      x_anti_ccp,
      x_anti_dsdna_antibody,
      x_anti_gad65,
      x_anti_hcv,
      x_anti_nuclear_antibody,
      x_anti_smith_antibody,
      x_anti_ssa_ro_antibody,
      x_anti_ssb_la_antibody,
      x_anti_thyroglobulin_antibody,
      x_anti_tpo_antibody,
      x_anti_xa,
      x_anticardiolipin_igg,
      x_anticardiolipin_igm,
      x_antistreptolysin_o,
      x_antithrombin_iii,
      x_apolipoprotein_b,
      x_arterial_pco2,
      x_arterial_ph,
      x_arterial_po2,
      x_aspartate_aminotransferase,
      x_ast_alt_ratio,
      x_atherogenic_index_of_plasma,
      x_atypical_lymphocytes,
      x_band_neutrophils,
      x_base_excess,
      x_basophils,
      x_beta_2_microglobulin,
      x_bicarbonate,
      x_bilirubin_direct,
      x_bilirubin_indirect,
      x_bilirubin_total,
      x_blood_type_rh,
      x_blood_urea_nitrogen,
      x_bnp,
      x_c_peptide,
      x_c_reactive_protein,
      x_ca_15_3,
      x_ca_19_9,
      x_calcitonin,
      x_calcium,
      x_carbamazepine,
      x_carcinoembryonic_antigen,
      x_cardiac_troponin_i,
      x_cardiac_troponin_t,
      x_ceruloplasmin,
      x_chikungunya_igm,
      x_chloride,
      x_cholesterol_hdl_ratio,
      x_cholesterol_total,
      x_cholinesterase,
      x_chromogranin_a,
      x_cmv_igg,
      x_cmv_igm,
      x_complement_c3,
      x_complement_c4,
      x_complement_ch50,
      x_copper,
      x_cortisol,
      x_covid_19_antigen,
      x_creatine_kinase,
      x_creatine_kinase_mb,
      x_creatinine,
      x_csf_cell_count,
      x_csf_glucose,
      x_csf_oligoclonal_bands,
      x_csf_protein,
      x_ctx_c_telopeptide,
      x_cyclosporine,
      x_cystatin_c,
      x_d_dimer,
      x_dengue_igg,
      x_dengue_igm,
      x_dengue_ns1,
      x_deoxypyridinoline,
      x_dhea_s,
      x_diastolic_blood_pressure,
      x_digoxin,
      x_direct_coombs,
      x_ebv_vca_igm,
      x_eosinophils,
      x_erythrocyte_sedimentation_rate,
      x_estimated_average_glucose,
      x_estimated_glomerular_filtration_rate,
      x_fecal_calprotectin,
      x_fecal_occult_blood,
      x_ferritin,
      x_fibrinogen,
      x_five_prime_nucleotidase,
      x_fluid_albumin,
      x_fluid_cell_count,
      x_fluid_ldh,
      x_fluid_protein,
      x_folate,
      x_follicle_stimulating_hormone,
      x_free_testosterone,
      x_fructosamine,
      x_galectin_3,
      x_gamma_glutamyl_transferase,
      x_globulin,
      x_glucose_6_phosphate_dehydrogenase,
      x_glucose_fasting,
      x_glucose_post_prandial,
      x_glucose_random,
      x_glycated_albumin,
      x_growth_hormone,
      x_h_pylori_igg,
      x_h_pylori_stool_antigen,
      x_haptoglobin,
      x_hbcab_igg,
      x_hbcab_igm,
      x_hbeab,
      x_hbeag,
      x_hbsab,
      x_hbsag,
      x_hdl_cholesterol,
      x_he4,
      x_hematocrit,
      x_hemoglobin,
      x_hemoglobin_a1c,
      x_hemoglobin_electrophoresis,
      x_hemoglobin_f,
      x_hemoglobin_s,
      x_hiv_antibody,
      x_hiv_combo,
      x_hla_b27,
      x_homocysteine,
      x_hs_c_reactive_protein,
      x_hsv_1_igg,
      x_hsv_2_igg,
      x_ia2_antibody,
      x_igf_1,
      x_immature_granulocytes,
      x_immunoglobulin_a,
      x_immunoglobulin_e,
      x_immunoglobulin_g,
      x_immunoglobulin_m,
      x_indirect_coombs,
      x_insulin,
      x_international_normalized_ratio,
      x_lactate,
      x_lactate_dehydrogenase,
      x_ldl_cholesterol,
      x_ldl_hdl_ratio,
      x_leptospira_igm,
      x_lipase,
      x_lipoprotein_a,
      x_lithium,
      x_lp_pla2,
      x_lupus_anticoagulant,
      x_luteinizing_hormone,
      x_lymphocytes,
      x_magnesium,
      x_malaria_antigen,
      x_mantoux_tuberculin,
      x_mean_corpuscular_hemoglobin,
      x_mean_corpuscular_hemoglobin_concentration,
      x_mean_corpuscular_volume,
      x_mean_platelet_volume,
      x_measles_igg,
      x_methotrexate,
      x_mixing_study,
      x_monocytes,
      x_myeloperoxidase,
      x_neuron_specific_enolase,
      x_neutrophil_lymphocyte_ratio,
      x_neutrophils,
      x_non_hdl_cholesterol,
      x_nt_probnp,
      x_nucleated_rbc,
      x_osmolality_serum,
      x_osmolality_unspecified,
      x_osmolality_urine,
      x_osteocalcin,
      x_oxygen_saturation,
      x_p1np,
      x_parathyroid_hormone,
      x_peak_expiratory_flow,
      x_phenytoin,
      x_phosphorus,
      x_platelet_count,
      x_platelet_distribution_width,
      x_potassium,
      x_procalcitonin,
      x_prolactin,
      x_prostate_specific_antigen_free,
      x_prostate_specific_antigen_total,
      x_protein_c,
      x_protein_s,
      x_prothrombin_time,
      x_pulse_rate,
      x_red_blood_cell_count,
      x_red_cell_distribution_width_cv,
      x_red_cell_distribution_width_sd,
      x_renin,
      x_respiratory_rate,
      x_reticulocyte_count,
      x_reticulocyte_production_index,
      x_reverse_t3,
      x_rheumatoid_factor,
      x_rpr,
      x_rubella_igg,
      x_rubella_igm,
      x_s_100_protein,
      x_sars_cov_2_antibody,
      x_selenium,
      x_serum_ascites_albumin_gradient,
      x_serum_iron,
      x_seventeen_oh_progesterone,
      x_sex_hormone_binding_globulin,
      x_sodium,
      x_specific_ige,
      x_sperm_count,
      x_sperm_morphology,
      x_sperm_motility,
      x_stool_ova_and_parasites,
      x_stool_reducing_substances,
      x_systolic_blood_pressure,
      x_tacrolimus,
      x_testosterone_total,
      x_thalassemia_screen,
      x_theophylline,
      x_thyroglobulin,
      x_thyroid_stimulating_hormone,
      x_thyroxine_free,
      x_thyroxine_total,
      x_total_iron_binding_capacity,
      x_total_protein,
      x_toxoplasma_igg,
      x_toxoplasma_igm,
      x_transferrin_saturation,
      x_triglycerides,
      x_triiodothyronine_free,
      x_triiodothyronine_total,
      x_trypsinogen,
      x_tryptase,
      x_urea,
      x_uric_acid,
      x_urine_albumin_creatinine_ratio,
      x_urine_bilirubin,
      x_urine_blood,
      x_urine_creatinine,
      x_urine_glucose,
      x_urine_ketones,
      x_urine_leukocyte_esterase,
      x_urine_microalbumin,
      x_urine_nitrite,
      x_urine_ph,
      x_urine_protein,
      x_urine_rbc,
      x_urine_specific_gravity,
      x_urine_urobilinogen,
      x_urine_wbc,
      x_valproic_acid,
      x_vancomycin,
      x_varicella_igg,
      x_vdrl,
      x_vitamin_a,
      x_vitamin_b1,
      x_vitamin_b12,
      x_vitamin_b6,
      x_vitamin_d_125_dihydroxy,
      x_vitamin_d_25_hydroxy,
      x_vitamin_e,
      x_vitamin_k,
      x_vldl_cholesterol,
      x_white_blood_cell_count,
      x_widal_paratyphi_o,
      x_widal_typhi_h,
      x_widal_typhi_o,
      x_zinc,
    ] as Explanation[]
  ).map((e) => [e.normalizedTerm, e]),
);

export function explanationFor(normalizedTerm: string | undefined | null): Explanation | null {
  return normalizedTerm ? (EXPLANATIONS[normalizedTerm] ?? null) : null;
}

/** Every test with a curated explanation, by title (chat: general questions). */
export const EXPLAINED_TESTS: { term: string; title: string }[] = Object.values(EXPLANATIONS)
  .map((e) => ({ term: e.normalizedTerm, title: e.title }))
  .sort((a, b) => a.title.localeCompare(b.title));
