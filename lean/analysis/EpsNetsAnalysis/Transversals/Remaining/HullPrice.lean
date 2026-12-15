module

public import EpsNetsAnalysis.Transversals.Remaining.HullAverage
public import EpsNetsAnalysis.Transversals.Remaining.HullCost
public import EpsNetsAnalysis.Transversals.Remaining.HullColors
public import EpsNetsAnalysis.Transversals.Remaining.RecordApply

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

variable [Fintype I]

theorem Shell.contribution (a : Shell R) (x : Fin (m+1) → I) (q : Prune R (a.take (support x))) :
    4*(visited R (support x):ℝ) ≤ (4-((m+1:ℕ):ℝ))*a.height (support x) +
        (∑ k, a.height (without x k)) + ∑ k, fresh R (without x k) (x k) := by
  have g := sum_le_sum (s:=univ) (fun k _ => a.step x k)
  rw [sum_const,nsmul_eq_mul,card_univ,Fintype.card_fin,sum_add_distrib,
    sum_add_distrib,sum_boole] at g
  linarith [a.save q]

def Shell.mean (a : Shell R) (p : Law I) (m : ℕ) := sample p m a.height

theorem Shell.average (a : Shell R) (p : Law I)
    (h : ∀ x : Fin (m+1) → I, Prune R (a.take (support x))) :
    paid R p (m+1) ≤ init (m+1) (a.mean p) (usefulMass R p) := by
  have t := (draws p (m+1)).avg_le (fun x => a.contribution x (h x))
  simp only [Law.avg_mul,Law.avg_add,Law.avg_sum,sample_omitted,sample_useful,
    sum_const,nsmul_eq_mul,card_univ,Fintype.card_fin] at t
  rw [sample_product (f:=fun S => (visited R S:ℝ)),sample_product (f:=a.height)] at t
  unfold paid init mean
  rw [Nat.add_sub_cancel]
  linarith

theorem Shell.initial (a : Shell R) (p : Law I) (m : ℕ) (lo : 1 ≤ m) (hi : m ≤ 13)
    (h : ∀ V : Finset I, V.card ≤ 13 → ∃ c, Mixed R (a.take V) c) :
    paid R p m ≤ init m (a.mean p) (usefulMass R p) := by
  obtain _|m := m
  · omega
  apply a.average
  intro x
  have b : (support x).card ≤ 13 :=
    card_image_le.trans (by rw [card_univ,Fintype.card_fin];exact hi)
  obtain ⟨_,u⟩ := h _ b
  exact u.prune

end
end EpsNets3D.Transversals.Records
