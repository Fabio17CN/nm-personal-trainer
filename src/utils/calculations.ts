import { 
  Gender, 
  Perimeters, 
  Skinfolds, 
  CalculatedIndicators, 
  PosturalViewType, 
  PosturalPhotoAssessment, 
  CombinedPosturalVerdict 
} from '../types';

/**
 * Calculates BMI (Índice de Massa Corporal)
 */
export function calculateBMI(weightKg: number, heightCm: number): { bmi: number; classification: string } {
  if (!weightKg || !heightCm) return { bmi: 0, classification: 'N/D' };
  const heightM = heightCm / 100;
  const bmi = Number((weightKg / (heightM * heightM)).toFixed(1));

  let classification = 'Normal';
  if (bmi < 18.5) classification = 'Abaixo do peso';
  else if (bmi <= 24.9) classification = 'Peso normal (Eutrofia)';
  else if (bmi <= 29.9) classification = 'Sobrepeso (Pré-obesidade)';
  else if (bmi <= 34.9) classification = 'Obesidade Grau I';
  else if (bmi <= 39.9) classification = 'Obesidade Grau II';
  else classification = 'Obesidade Grau III (Mórbida)';

  return { bmi, classification };
}

/**
 * Calculates Body Fat % via Jackson & Pollock 7 Skinfolds or 3 Skinfolds
 */
export function calculateBodyFat(
  gender: Gender,
  age: number,
  skinfolds: Skinfolds,
  weightKg: number,
  heightCm: number
): { bodyFatPercent: number; classification: string; leanMassKg: number; fatMassKg: number } {
  const sum7 = 
    (skinfolds.chest || 0) +
    (skinfolds.triceps || 0) +
    (skinfolds.subscapular || 0) +
    (skinfolds.midaxillary || 0) +
    (skinfolds.suprailiac || 0) +
    (skinfolds.abdominal || 0) +
    (skinfolds.thigh || 0);

  let bodyFatPercent = 0;

  if (sum7 > 10) {
    let bodyDensity = 0;
    if (gender === 'M') {
      // Jackson & Pollock 7 dobras Homens
      bodyDensity = 1.112 - (0.00043499 * sum7) + (0.00000055 * sum7 * sum7) - (0.00028826 * age);
    } else {
      // Jackson & Pollock 7 dobras Mulheres
      bodyDensity = 1.097 - (0.00046971 * sum7) + (0.00000056 * sum7 * sum7) - (0.00012828 * age);
    }
    // Equação de Siri
    if (bodyDensity > 0) {
      bodyFatPercent = Number(((495 / bodyDensity) - 450).toFixed(1));
    }
  } else {
    // Estimativa por IMC e Idade caso dobras não estejam preenchidas
    const { bmi } = calculateBMI(weightKg, heightCm);
    if (gender === 'M') {
      bodyFatPercent = Number((1.20 * bmi + 0.23 * age - 16.2).toFixed(1));
    } else {
      bodyFatPercent = Number((1.20 * bmi + 0.23 * age - 5.4).toFixed(1));
    }
  }

  // Bounds
  if (bodyFatPercent < 3) bodyFatPercent = 3.0;
  if (bodyFatPercent > 60) bodyFatPercent = 60.0;

  let classification = 'Adequado';
  if (gender === 'M') {
    if (bodyFatPercent < 6) classification = 'Gordura Essencial';
    else if (bodyFatPercent <= 13) classification = 'Atleta';
    else if (bodyFatPercent <= 17) classification = 'Excelente / Bom';
    else if (bodyFatPercent <= 24) classification = 'Médio / Aceitável';
    else classification = 'Elevado (% Gordura Alto)';
  } else {
    if (bodyFatPercent < 13) classification = 'Gordura Essencial';
    else if (bodyFatPercent <= 20) classification = 'Atleta';
    else if (bodyFatPercent <= 24) classification = 'Excelente / Bom';
    else if (bodyFatPercent <= 31) classification = 'Médio / Aceitável';
    else classification = 'Elevado (% Gordura Alto)';
  }

  const fatMassKg = Number(((weightKg * bodyFatPercent) / 100).toFixed(1));
  const leanMassKg = Number((weightKg - fatMassKg).toFixed(1));

  return { bodyFatPercent, classification, leanMassKg, fatMassKg };
}

/**
 * Taxa Metabólica Basal (TMB) - Equação de Mifflin-St Jeor
 */
export function calculateBMR(gender: Gender, weightKg: number, heightCm: number, age: number): number {
  if (!weightKg || !heightCm || !age) return 0;
  // Homens: 10 * peso(kg) + 6.25 * altura(cm) - 5 * idade + 5
  // Mulheres: 10 * peso(kg) + 6.25 * altura(cm) - 5 * idade - 161
  let bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
  if (gender === 'M') {
    bmr += 5;
  } else {
    bmr -= 161;
  }
  return Math.round(bmr);
}

/**
 * RCEst - Relação Cintura-Estatura
 */
export function calculateWaistToHeight(waistCm: number, heightCm: number): { ratio: number; risk: string } {
  if (!waistCm || !heightCm) return { ratio: 0, risk: 'N/D' };
  const ratio = Number((waistCm / heightCm).toFixed(2));
  let risk = 'Normal / Saudável';
  if (ratio >= 0.50 && ratio < 0.60) {
    risk = 'Risco Aumentado';
  } else if (ratio >= 0.60) {
    risk = 'Risco Muito Elevado';
  }
  return { ratio, risk };
}

/**
 * Índice de Conicidade (Cálculo de acúmulo de gordura abdominal)
 * IC = Cintura(m) / (0.109 * sqrt(Peso(kg) / Altura(m)))
 */
export function calculateConicityIndex(waistCm: number, weightKg: number, heightCm: number): number {
  if (!waistCm || !weightKg || !heightCm) return 0;
  const waistM = waistCm / 100;
  const heightM = heightCm / 100;
  const denominator = 0.109 * Math.sqrt(weightKg / heightM);
  if (denominator === 0) return 0;
  return Number((waistM / denominator).toFixed(2));
}

/**
 * RCQ - Relação Cintura-Quadril
 */
export function calculateWaistToHip(gender: Gender, waistCm: number, hipCm: number): { ratio: number; risk: string } {
  if (!waistCm || !hipCm) return { ratio: 0, risk: 'N/D' };
  const ratio = Number((waistCm / hipCm).toFixed(2));
  let risk = 'Baixo Risco';
  if (gender === 'M') {
    if (ratio >= 0.90 && ratio <= 0.95) risk = 'Risco Moderado';
    else if (ratio > 0.95) risk = 'Alto Risco';
  } else {
    if (ratio >= 0.80 && ratio <= 0.85) risk = 'Risco Moderado';
    else if (ratio > 0.85) risk = 'Alto Risco';
  }
  return { ratio, risk };
}

/**
 * Peso Ideal de Referência (IMC 22.0)
 */
export function calculateIdealWeight(heightCm: number): number {
  if (!heightCm) return 0;
  const heightM = heightCm / 100;
  return Number((22.0 * heightM * heightM).toFixed(1));
}

/**
 * Computes all body composition indicators at once
 */
export function computeAllIndicators(
  gender: Gender,
  age: number,
  weightKg: number,
  heightCm: number,
  perimeters: Perimeters,
  skinfolds: Skinfolds
): CalculatedIndicators {
  const { bmi, classification: bmiClassification } = calculateBMI(weightKg, heightCm);
  const { bodyFatPercent, classification: bodyFatClassification, leanMassKg, fatMassKg } = calculateBodyFat(gender, age, skinfolds, weightKg, heightCm);
  const bmr = calculateBMR(gender, weightKg, heightCm, age);
  const { ratio: waistToHeightRatio, risk: waistToHeightRisk } = calculateWaistToHeight(perimeters.waist || perimeters.abdomen, heightCm);
  const conicityIndex = calculateConicityIndex(perimeters.waist || perimeters.abdomen, weightKg, heightCm);
  const { ratio: waistToHipRatio, risk: waistToHipRisk } = calculateWaistToHip(gender, perimeters.waist || perimeters.abdomen, perimeters.hip);
  const idealWeightKg = calculateIdealWeight(heightCm);

  return {
    bmi,
    bmiClassification,
    bodyFatPercent,
    bodyFatClassification,
    leanMassKg,
    fatMassKg,
    bmr,
    waistToHeightRatio,
    waistToHeightRisk,
    conicityIndex,
    waistToHipRatio,
    waistToHipRisk,
    idealWeightKg
  };
}

/**
 * Cross-validates all 4 postural photos (Frontal, Lateral D, Lateral E, Costas)
 * and generates a combined, non-medical professional postural insight report.
 */
export function generateCombinedPosturalVerdict(
  photos: Record<PosturalViewType, PosturalPhotoAssessment | null>
): CombinedPosturalVerdict {
  const pointsOfAttention: string[] = [];
  const crossValidationEvidence: string[] = [];
  const recommendedFocus: string[] = [];

  const frontal = photos.frontal;
  const costas = photos.costas;
  const latD = photos.lateral_right;
  const latE = photos.lateral_left;

  let analyzedCount = 0;
  if (frontal?.imageUrl) analyzedCount++;
  if (costas?.imageUrl) analyzedCount++;
  if (latD?.imageUrl) analyzedCount++;
  if (latE?.imageUrl) analyzedCount++;

  // Frontal vs Costas cross check for shoulder elevation
  const frontalShoulderDiff = frontal?.aiAnalysis?.shoulderAngleDeg || 0;
  const costasShoulderDiff = costas?.aiAnalysis?.shoulderAngleDeg || 0;

  if (Math.abs(frontalShoulderDiff) > 1.2 && Math.abs(costasShoulderDiff) > 1.2) {
    crossValidationEvidence.push('Desnível de ombro confirmado em ambas as vistas (Frontal + Costas). Evidência postural alta.');
    pointsOfAttention.push(`Assimetria escapular/escapuloumeral (${Math.max(Math.abs(frontalShoulderDiff), Math.abs(costasShoulderDiff)).toFixed(1)}° de inclinação).`);
    recommendedFocus.push('Mobilidade de cintura escapular e fortalecimento do trapézio inferior/serrátil anterior');
  } else if (Math.abs(frontalShoulderDiff) > 1.5) {
    pointsOfAttention.push(`Leve elevação do ombro ${frontalShoulderDiff > 0 ? 'direito' : 'esquerdo'} na vista frontal.`);
  }

  // Pelvic / Hip Tilt cross check
  const frontalPelvis = frontal?.aiAnalysis?.pelvisAngleDeg || 0;
  if (Math.abs(frontalPelvis) > 1.5) {
    pointsOfAttention.push(`Assimetria da linha pélvica (${Math.abs(frontalPelvis).toFixed(1)}° de desnível das cristas ilíacas).`);
    recommendedFocus.push('Trabalho unilatéral de glúteo médio, core anti-rotação e liberação de quadrado lombar');
  }

  // Lateral views: Forward Head & Forward Shoulder
  const headProjD = latD?.aiAnalysis?.headForwardProjectionCm || 0;
  const headProjE = latE?.aiAnalysis?.headForwardProjectionCm || 0;
  const maxHeadProj = Math.max(headProjD, headProjE);

  if (maxHeadProj > 2.5) {
    crossValidationEvidence.push(`Projeção anterior da cabeça detectada no perfil lateral (~${maxHeadProj.toFixed(1)} cm à frente da linha de prumo).`);
    pointsOfAttention.push('Projeção anterior de cabeça (Forward Head Posture).');
    recommendedFocus.push('Fortalecimento dos flexores profundos do pescoço e retração cervical');
  }

  const armProjD = latD?.aiAnalysis?.armForwardProjectionCm || 0;
  const armProjE = latE?.aiAnalysis?.armForwardProjectionCm || 0;
  if (Math.max(armProjD, armProjE) > 3.0) {
    pointsOfAttention.push('Protração de ombros / antepulsão braquial (ombros caídos à frente).');
    recommendedFocus.push('Alongamento de peitoral menor/maior e fortalecimento de rombóides e manguito rotador');
  }

  if (pointsOfAttention.length === 0) {
    pointsOfAttention.push('Excelente alinhamento global nas vistas analisadas, sem desvios significativos detectados.');
    recommendedFocus.push('Manutenção de postura com treinos equilibrados e fortalecimento postural preventivo');
  }

  const summaryText = analyzedCount < 2
    ? 'Análise postural preliminar baseada nas fotos inseridas. Recomenda-se registrar ao menos 2 vistas (Frontal e Lateral) para validação cruzada.'
    : `Parecer Integrado (${analyzedCount} vistas cruzadas): Identificado alinhamento corporal geral com ${pointsOfAttention.length} ponto(s) de atenção para foco no treinamento. Este parecer é uma ferramenta de apoio visual e biofeedback ao treino, não constituindo diagnóstico médico.`;

  return {
    pointsOfAttention,
    crossValidationEvidence,
    summaryText,
    recommendedFocus
  };
}
