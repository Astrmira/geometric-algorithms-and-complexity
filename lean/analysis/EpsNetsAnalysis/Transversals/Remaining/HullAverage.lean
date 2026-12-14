module

public import EpsNetsAnalysis.Transversals.Remaining.HullTuple

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

variable [Fintype I]

theorem sample_product (p : Law I) (m : ℕ) (f : Finset I → ℝ) :
    (draws p m).avg (fun x => f (support x)) = sample p m f := by
  induction m generalizing f with
  | zero =>
    have e (x : Fin 0 → I) : support x = ∅ := by ext; simp [seen]
    simp only [e,Law.avg_const,sample]
  | succ m ih =>
    have u := marginal p (0 : Fin (m+1)) (fun i y => f (insert i (support y)))
    have e (x : Fin (m+1) → I) :
        insert (x 0) (support (x ∘ (0 : Fin (m+1)).succAbove)) = support x := reinsert x 0
    simp only [e] at u
    rw [u,sample,← ih]

theorem sample_omitted (p : Law I) (k : Fin (m+1)) (f : Finset I → ℝ) :
    (draws p (m+1)).avg (fun x => f (without x k)) = sample p m f := by
  have u := marginal p k (fun _ y => f (support y))
  simpa only [without,Law.avg_const,sample_product] using u

theorem sample_useful (R : I → J → Prop) (p : Law I) (k : Fin (m+1)) :
    (draws p (m+1)).avg (fun x => fresh R (without x k) (x k)) = usefulMass R p m := by
  have u := marginal p k (fun i y => fresh R (support y) i)
  simpa only [without,fresh_avg,sample_product,usefulMass] using u

end
end EpsNets3D.Transversals.Records
