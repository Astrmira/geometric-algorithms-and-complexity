module

public import EpsNetsAnalysis.Transversals.Remaining.HullPaint

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

variable {A : Type} [Fintype I] [Fintype A] {p : Law I} {d : Law A} {π : A → I}

def Splits (π : A → I) (d : Law A) (p : Law I) :=
  ∀ g : I → ℝ, d.avg (fun a => g (π a)) = p.avg g

theorem Splits.samples (l : Splits π d p) (m : ℕ) (f : Finset I → ℝ) :
    sample d m (fun S => f (S.image π)) = sample p m f := by
  induction m generalizing f with
  | zero => simp [sample]
  | succ m ih =>
    rw [sample,sample,← ih]
    simp only [image_insert]
    congr 1
    exact funext fun S => l (fun i => f (insert i (S.image π)))

def liftHits (R : I → J → Prop) (π : A → I) (a : A) (j : J) := R (π a) j

omit [Fintype I] [Fintype A] in
theorem projected (T : Finset A) (j : J) :
    met R (T.image π) j ↔ met (liftHits R π) T j := by
  simp [met,liftHits]

omit [Fintype I] in
theorem projection_cost (R : I → J → Prop) (π : A → I) (T : Finset A) :
    visited R (T.image π) ≤ visited (liftHits R π) T := by
  obtain ⟨B,e,g,_⟩ := attained (liftHits R π) T
  have h : Cover (targets R (T.image π)) (B.image π) := by
    intro j
    exact (projected B j.val).mpr (g _ ((projected _ _).mp j.property))
  exact h.opt_le.trans (card_image_le.trans_eq e)

theorem projected_fresh (T : Finset A) (i : A) :
    fresh (liftHits R π) T i = fresh R (T.image π) (π i) := by
  have h (j : J) : missed R (T.image π) j ↔ missed (liftHits R π) T j := by
    rw [← not_met,← not_met,projected]
  have e : i ∈ useful (liftHits R π) T ↔ π i ∈ useful R (T.image π) := by
    constructor
    · intro r
      obtain ⟨j,z,q⟩ := (mem_filter.mp r).2
      exact mem_filter.mpr ⟨mem_univ _,j,(h j).mpr z,q⟩
    · intro r
      obtain ⟨j,z,q⟩ := (mem_filter.mp r).2
      exact mem_filter.mpr ⟨mem_univ _,j,(h j).mp z,q⟩
  unfold fresh
  simp only [e]

theorem Splits.paid_le (l : Splits π d p) (R : I → J → Prop) (m : ℕ) :
    paid R p m ≤ paid (liftHits R π) d m := by
  unfold paid
  rw [← l.samples]
  exact sample_le _ _ (fun S => by exact_mod_cast projection_cost R π S)

theorem Splits.useful (l : Splits π d p) (R : I → J → Prop) (m : ℕ) :
    usefulMass (liftHits R π) d m = usefulMass R p m := by
  unfold usefulMass
  rw [← l.samples]
  congr 1
  ext S
  rw [← fresh_avg,← fresh_avg,← l]
  exact congrArg d.avg (funext (projected_fresh _))

end
end EpsNets3D.Transversals.Records
