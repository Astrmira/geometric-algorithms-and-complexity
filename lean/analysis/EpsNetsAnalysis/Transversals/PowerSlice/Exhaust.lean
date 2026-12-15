module

public import EpsNetsAnalysis.Transversals.PowerSlice.Near
public import EpsNetsAnalysis.Transversals.PowerSlice.Stable

@[expose] public section

namespace EpsNets3D.Transversals.PowerSlice
noncomputable section
open scoped Classical
open Finset

open Real Shell
variable {I J : Type} {X A U S : Finset I} {p q : I} {f : I → ℕ}
  {x t z a : ℝ} {ξ : ℤ} {i j b D : ℕ} {Y g : I → ℝ}

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o a₀ : J → ℝ} {z₀ : J → ℤ} {B B₁ : J → Branch b} {T : Finset J}
  {d N : ℕ} {P : I → Test d} {w H τ : ℝ} {Y₁ : ℕ → Finset J}

open BandCover
variable [Fintype I] [DecidableEq I] [DecidableEq J] {c : Design}

variable {V : I → ℝ}


def Design.nearFee (c : Design) (d b : ℕ) (w τ : ℝ) :=
  c.M*(c.L*Occurrences.chargeRate d (length b) c.L (w*capacity τ) 1)

def Design.allFee (c : Design) (d b : ℕ) (w τ : ℝ) :=
  c.nearFee d b (w*2) τ+c.fee d b (w*2)

/-- 从两标记间的尺度夹逼直接推出所有时间层的费用，包含紧贴横向端点的情形。 -/
theorem exhaust (fit : Fit c b N (w*2)) (u : 1 ≤ w) (dim : 4 ≤ d)
    (n : X.card ≤ N) (e : 0 < τ) (r : Diameter X g c.D)
    (mon : ∀ p ∈ X,∀ q ∈ X,V p ≤ V q → g p ≤ g q)
    (s : ∀ i ∈ range c.L,∀ j ∈ Y₁ i,Strict P (G j))
    (y : ∀ i ∈ range c.L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧ ((G j).card:ℝ) ≤ 2*2^i ∧
      Chart X (G j) (A₀ j) V Y g τ b (B j) (B₁ j) (o j) (a₀ j) (z₀ j)) :
    TimeGrid.Budget G Y₁ c.L c.M (c.allFee d b w τ*X.card) := by
  let F := fun j => (A₀ j).filter (localPart X g (o j))
  let Z := fun j => (A₀ j).filter fun p => ¬localPart X g (o j) p
  have sc (C : J → Finset I) (i) (t : i ∈ range c.L) (j) (n : j ∈ heavy Y₁ C (w*2) i) :=
    s i t j (meets.mp n).1
  rw [Design.allFee,add_mul]
  apply two (F:=F) (G:=Z) (zero_lt_one.trans_le u) (fun _ t _ m => (y _ t _ m).1)
  · intro _ _ j _ p d
    exact (em (localPart X g (o j) p)).imp
      (fun l => mem_filter.mpr ⟨d,l⟩) (fun l => mem_filter.mpr ⟨d,l⟩)
  · apply TimeGrid.Budget.constant (C:=Occurrences.chargeRate d (length b) c.L
        (w*2*capacity τ) 1*X.card) _ (by unfold Design.nearFee;exact le_of_eq (by ring))
    intro i t
    apply winner (B:=B) (V:=V) (Y:=Y) (Z:=cell X g τ)
      dim fit.rad (n.trans fit.labels) (sc F i t)
      (mul_pos fit.pos (zero_lt_one.trans_le (width_pos τ))) zero_le_one
      (fun _ => filter_subset ..) (two_cells X g τ)
    intro j l
    obtain ⟨a,p⟩ := meets.mp l
    exact nearby e fit.pos ((y i t j a).2.2.shrink (U:=F j) (filter_subset ..))
      (fun _ v => (mem_filter.mp v).2) p
  obtain ⟨times,h⟩ := assign r o A₀
  apply stable (A₀:=Z) (Y:=Y) (X₀:=Y) (B:=B) (B₁:=B₁) (times:=times)
    (o:=o) (a₀:=a₀) (z₀:=z₀) fit dim n mon (sc Z)
  · exact fun _ t _ v => (y _ t _ (meets.mp v).1).2.2.bottom
  · intro i t
    refine ⟨?_,fun _ v => (y _ t _ (meets.mp v).1).2.2.right⟩
    intro j l p d
    obtain ⟨a,k⟩ := mem_filter.mp d
    obtain ⟨b,_,c,_⟩ := (y i t j (meets.mp l).1).2.2.mark p a
    exact ⟨b,(h j p a b k).1,(h j p a b k).2,c⟩
  intro i t j l
  obtain ⟨a,p⟩ := meets.mp l
  obtain ⟨_,q,v⟩ := y i t j a
  exact ⟨p,q,v.inside.shrink (filter_subset ..),fun _ d =>
    (v.mark _ (mem_filter.mp d).1).2.2.2⟩

end
end EpsNets3D.Transversals.PowerSlice
