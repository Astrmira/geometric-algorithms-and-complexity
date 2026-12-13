module

public import EpsNetsAnalysis.Transversals.Probability.Degree

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset

namespace Experiment

variable {I : Type} [Fintype I] [DecidableEq I] (M : Experiment I)

omit [Fintype I] [DecidableEq I] in
theorem rate_two (x : I → Bool) (e : Triple I) : M.rate x e ≤ 2*M.q :=
  (mul_le_mul_of_nonneg_left (M.a.bounds _ _).2 M.pos).trans_eq (mul_comm _ _)

omit [Fintype I] [DecidableEq I] in
theorem bern_one_bound (x : I → Bool) (e : Triple I) :
    |(bern (M.rate x e) (M.rate_ok x e)).avg (fun b => obs b - M.q)| ≤ 3*M.q := by
  have := M.pos
  have a := (M.rate_ok x e).1
  have b := M.rate_two x e
  rw [bern_center,abs_le]
  constructor <;> linarith

omit [Fintype I] [DecidableEq I] in
theorem bern_two_bound (x : I → Bool) (e : Triple I) :
    |(bern (M.rate x e) (M.rate_ok x e)).avg
      (fun b => (obs b-M.q) * (obs b-M.q))| ≤ 3*M.q := by
  have q := M.pos
  have u := M.upper
  have c := (M.rate_ok x e).1
  have g := M.rate_two x e
  rw [bern_avg]
  simp only [obs,↓reduceIte,Bool.false_eq_true,zero_sub]
  rw [abs_le]
  constructor <;> nlinarith [mul_nonneg q c,mul_le_of_le_one_right c u,
    mul_nonneg (sub_nonneg.mpr (M.rate_ok x e).2) (sq_nonneg M.q),
    mul_nonneg c (sq_nonneg (1-M.q))]

theorem joint_bound (F G : Finset (Triple I)) :
    |M.planted.avg (fun y => M.statistic F y * M.statistic G y)| ≤
      (3*M.q)^(F ∪ G).card := by
  rw [planted,Law.mix_avg]
  apply Law.avg_abs
  intro x
  let P := fun e => bern (M.rate x e) (M.rate_ok x e)
  let f := fun _ : Triple I => fun b => obs b - M.q
  let H := fun i => (P i).avg (fun b => restrict F f i b * restrict G f i b)
  change |(product P).avg (fun y => (∏ i ∈ F, f i (y i)) * ∏ i ∈ G, f i (y i))| ≤ _
  rw [cross_avg]
  have eq : ∏ i, H i = ∏ i ∈ F ∪ G, H i := by
    symm
    apply prod_subset (subset_univ _)
    intro i _ n
    have a : i ∉ F := fun h => n (mem_union_left _ h)
    have b : i ∉ G := fun h => n (mem_union_right _ h)
    simp [H,restrict,a,b]
  rw [eq,abs_prod,← prod_const]
  apply prod_le_prod₀ (fun _ _ => abs_nonneg _)
  intro i hi
  by_cases a : i ∈ F
  · by_cases b : i ∈ G
    · simpa only [H,P,restrict,f,ite_eq_left a,ite_eq_left b] using M.bern_two_bound x i
    simpa only [H,P,restrict,f,ite_eq_left a,ite_eq_right b,mul_one] using M.bern_one_bound x i
  have b := (mem_union.mp hi).resolve_left a
  simpa only [H,P,restrict,f,ite_eq_right a,ite_eq_left b,one_mul] using M.bern_one_bound x i

theorem independent_stat {F G : Finset (Triple I)}
    (d : Disjoint (sitesOf F) (sitesOf G)) : M.planted.cov (M.statistic F) (M.statistic G) = 0 := by
  have edge : Disjoint F G := by
    apply disjoint_left.mpr
    intro e a b
    obtain ⟨i,hi⟩ := card_pos.mp (show 0 < e.val.card by rw [e.property];decide)
    exact disjoint_left.mp d (mem_sites.mpr ⟨e,a,hi⟩) (mem_sites.mpr ⟨e,b,hi⟩)
  have eq (x : I → Bool) :
      (M.given x).avg (fun y => M.statistic F y * M.statistic G y) =
      (M.given x).avg (M.statistic F) * (M.given x).avg (M.statistic G) :=
    cross_disjoint _ _ _ (fun _ b => obs b-M.q) (fun _ b => obs b-M.q) edge
  unfold Law.cov planted
  simp_rw [Law.mix_avg,eq,given_stat]
  let P := fun _ : I => M.a.law
  have h := cross_disjoint P (sitesOf F) (sitesOf G) (fun i b => M.a.eta b ^ deg F i)
    (fun i b => M.a.eta b ^ deg G i) d
  have fact (a b c d : ℝ) : a*b*(c*d) = a*c*(b*d) := by ring
  unfold Bias.prior
  rw [show (fun x : I → Bool =>
        (M.q^F.card * ∏ i ∈ sitesOf F, M.a.eta (x i) ^ deg F i) *
        (M.q^G.card * ∏ i ∈ sitesOf G, M.a.eta (x i) ^ deg G i)) =
      (fun x => (M.q^F.card * M.q^G.card) * ((∏ i ∈ sitesOf F, M.a.eta (x i)^deg F i) *
        ∏ i ∈ sitesOf G, M.a.eta (x i)^deg G i)) from funext fun _ => fact _ _ _ _]
  simp_rw [Law.avg_mul]
  rw [h]
  ring

end Experiment

end
end EpsNets3D.Transversals.Prob
