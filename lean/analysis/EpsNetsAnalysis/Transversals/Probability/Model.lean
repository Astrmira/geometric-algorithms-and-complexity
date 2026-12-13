module

public import EpsNetsAnalysis.Transversals.Probability.Unique
public import EpsNetsAnalysis.Transversals.Parity.Private

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset


open Parity

abbrev Triple (I : Type) := {S : Finset I // S.card = 3}

def triples (I : Type) : Hyper I (Triple I) := ⟨Subtype.val,Subtype.property⟩

variable {I : Type}

abbrev sitesOf (F : Finset (Triple I)) := vertices (triples I) F
abbrev deg (F : Finset (Triple I)) := degree (triples I) F

theorem mem_sites {i : I} {F : Finset (Triple I)} : i ∈ sitesOf F ↔ ∃ e ∈ F, i ∈ e.val :=
  mem_biUnion

structure Experiment (I : Type) where
  a : Bias
  q : ℝ
  pos : 0 ≤ q
  upper : q ≤ 1
  allowed : ∀ (e : Triple I) (x : I → Bool), q * a.density e.val x ≤ 1

namespace Experiment

variable (M : Experiment I) [Fintype I] [DecidableEq I]

def rate (x : I → Bool) (e : Triple I) := M.q * M.a.density e.val x

omit [Fintype I] [DecidableEq I] in
theorem rate_ok (x : I → Bool) (e : Triple I) :
    0 ≤ M.rate x e ∧ M.rate x e ≤ 1 :=
  ⟨mul_nonneg M.pos (M.a.bounds _ _).1,M.allowed _ _⟩

def null : Law (Triple I → Bool) :=
  product fun _ => bern M.q ⟨M.pos,M.upper⟩

def given (x : I → Bool) : Law (Triple I → Bool) :=
  product fun e => bern (M.rate x e) (M.rate_ok x e)

def planted : Law (Triple I → Bool) :=
  (M.a.prior I).mix M.given

def statistic (F : Finset (Triple I)) (y : Triple I → Bool) :=
  ∏ e ∈ F, (obs (y e) - M.q)

omit [Fintype I] in
theorem group_signal (F : Finset (Triple I)) (x : I → Bool) :
    (∏ e ∈ F, M.a.signal e.val x) =
    ∏ i ∈ sitesOf F, M.a.eta (x i) ^ deg F i := by
  have eq (e : Triple I) (h : e ∈ F) : M.a.signal e.val x =
      ∏ i ∈ sitesOf F, if i ∈ e.val then M.a.eta (x i) else 1 := by
    rw [prod_ite_mem,inter_eq_right.mpr (show e.val ⊆ sitesOf F from sub_row (triples I) h)]
    rfl
  rw [prod_congr rfl eq,prod_comm]
  refine prod_congr rfl fun i _ => ?_
  rw [← prod_filter,prod_const]
  unfold deg degree
  congr 1
  apply congrArg card
  congr 1

theorem given_stat (F : Finset (Triple I)) (x : I → Bool) :
    (M.given x).avg (M.statistic F) =
      M.q^F.card * ∏ i ∈ sitesOf F, M.a.eta (x i) ^ deg F i := by
  unfold given statistic
  rw [product_part _ _ (fun _ x => obs x - M.q),← M.group_signal,← prod_const,← prod_mul_distrib]
  apply prod_congr rfl
  intro e _
  rw [bern_center,rate,Bias.density]
  ring

theorem planted_stat (F : Finset (Triple I)) :
    M.planted.avg (M.statistic F) =
      M.q^F.card * ∏ i ∈ sitesOf F, M.a.law.avg (fun x => M.a.eta x ^ deg F i) := by
  rw [planted,Law.mix_avg]
  simp_rw [given_stat]
  rw [Law.avg_mul,Bias.prior,product_part _ _ (fun i y => M.a.eta y ^ deg F i)]

theorem leaf_zero {F : Finset (Triple I)} {i : I} (h : i ∈ sitesOf F) (d : deg F i = 1) :
    M.planted.avg (M.statistic F) = 0 := by
  rw [planted_stat]
  rw [prod_eq_zero h (by rw [d];exact M.a.eta_one),mul_zero]

theorem null_stat {F : Finset (Triple I)} (h : F.Nonempty) :
    M.null.avg (M.statistic F) = 0 := by
  unfold null statistic
  rw [product_part _ _ (fun _ x => obs x - M.q)]
  obtain ⟨e,he⟩ := h
  exact prod_eq_zero he (by rw [bern_center,sub_self])

omit [Fintype I] [DecidableEq I] in
theorem variance_nonneg : 0 ≤ M.q*(1-M.q) := mul_nonneg M.pos (sub_nonneg.mpr M.upper)

theorem null_product (F G : Finset (Triple I)) :
    M.null.avg (fun x => M.statistic F x * M.statistic G x) =
      if F = G then (M.q*(1-M.q))^F.card else 0 := by
  let f := fun _ : Triple I => fun x => obs x - M.q
  let P := fun _ : Triple I => bern M.q ⟨M.pos,M.upper⟩
  have zero {A B : Finset (Triple I)} (n : ¬A ⊆ B) :
      M.null.avg (fun x => M.statistic A x * M.statistic B x) = 0 := by
    obtain ⟨i,hi,nj⟩ := not_subset.mp n
    exact cross_zero P A B f f ⟨i,hi,nj,bern_center.trans (sub_self _)⟩
  by_cases h : F = G
  · rw [ite_eq_left h,←h]
    apply Eq.trans (cross_same P F f f)
    rw [← prod_const]
    apply prod_congr rfl
    intro i _
    simp only [P,f,←sq,bern_square]
  rw [ite_eq_right h]
  by_cases a : F ⊆ G
  · simp_rw [mul_comm (M.statistic F _)]
    exact zero (fun b => h (Subset.antisymm a b))
  exact zero a

end Experiment

end
end EpsNets3D.Transversals.Prob
