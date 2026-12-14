module

public import EpsNetsAnalysis.Transversals.CurveOrder.Crossing
public import EpsNetsAnalysis.Transversals.Ordered.Alternation

@[expose] public section

namespace EpsNets3D.Transversals.CurveOrder
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {b d k l n s : ℕ} {P Q R T : ℝ[X]}
  {x y z a c u v w : ℝ}

variable {X₀ Y₀ F G : I → ℝ} {A B S U : Finset I} {i j : I}

variable {r t : Branch b} {ε : ℝ}


def length (b : ℕ) := 16*b^2+5

set_option maxHeartbeats 800000 in
theorem short {κ : Type} [LinearOrder κ] {f : I → κ}
    (a : r.shows X₀ Y₀ U A) (c : t.shows X₀ Y₀ U B) (h : 0 < b)
    (mono : ∀ i ∈ U,∀ j ∈ U,f i ≤ f j → X₀ i ≤ X₀ j) :
    ¬Ordered.Alt f U A B (length b) := by
  obtain ⟨ε,e,g,q⟩ := r.margin t X₀ Y₀ U
  obtain ⟨x,u,y,v,P,w⟩ := place r t h e
  rintro ⟨d,order,m⟩
  unfold length at order m
  have l (i j : ℕ) (a : i ≤ j) (b₀ : j < 16*b^2+5) :
      X₀ (d i) ≤ X₀ (d j) :=
    mono _ (m _ (a.trans_lt b₀)).1 _ (m _ b₀).1 (order _ _ a b₀)
  have even (i : ℕ) (s : i < 16*b^2+5) (z : i%2=0) :
      d i ∈ U ∧ d i ∈ A ∧ d i ∉ B := by
    obtain ⟨k,b₀,h⟩ := m i s
    exact ⟨k,b₀.mpr z,fun y => by have := h.mp y;omega⟩
  have odd (i : ℕ) (s : i < 16*b^2+5) (z : i%2=1) :
      d i ∈ U ∧ d i ∈ B ∧ d i ∉ A := by
    obtain ⟨k,b₀,h⟩ := m i s
    exact ⟨k,h.mpr z,fun y => by have := b₀.mp y;omega⟩
  have step (k : ℕ) (y₀ : k ≤ 8*b^2) :
      Slice.index P (X₀ (d (2*k+2))) < Slice.index P (X₀ (d (2*(k+1)+2))) := by
    obtain ⟨a₁,a₂,_⟩ := even (2*k) (by omega) (by omega)
    obtain ⟨c₁,c₂,c₃⟩ := odd (2*k+1) (by omega) (by omega)
    obtain ⟨d₁,d₂,d₃⟩ := even (2*k+2) (by omega) (by omega)
    obtain ⟨e₁,e₂,e₃⟩ := odd (2*k+3) (by omega) (by omega)
    obtain ⟨g₁,g₂,_⟩ := even (2*k+4) (by omega) (by omega)
    have r₀ (i j : ℕ) (m : i ≤ j) (w : j ≤ 2*k+4) := l i j m (by omega)
    have b₀ := middle (j:=d (2*k+1)) a a₁ a₂ d₁ d₂ (r₀ _ _ (by omega) (by omega))
      (r₀ _ _ (by omega) (by omega))
    have p := drop a c₁ c₃ b₀ d₁ d₂ (r₀ _ _ (by omega) (by omega))
    apply lt_of_lt_of_le _ (Slice.index_mono P (r₀ (2*k+3) (2*(k+1)+2) (by omega) (by omega)))
    exact crossing a c g q u v w d₁ d₂ d₃ e₁ e₂ e₃ (r₀ _ _ (by omega) (by omega))
      (middle c c₁ c₂ e₁ e₂ (r₀ _ _ (by omega) (by omega)) (r₀ _ _ (by omega) (by omega)))
      (middle a d₁ d₂ g₁ g₂ (r₀ _ _ (by omega) (by omega)) (r₀ _ _ (by omega) (by omega)))
      ((c _ d₁).2 _ ((c _ c₁).1.mp c₂).2.1 p.le)
  have f (k : ℕ) (e : k ≤ 8*b^2+1) : k ≤ Slice.index P (X₀ (d (2*k+2))) := by
    induction k with
    | zero => exact Nat.zero_le _
    | succ n ih => exact Nat.succ_le_of_lt ((ih (by omega)).trans_lt (step n (by omega)))
  have t := (f _ le_rfl).trans (Slice.index_le P _)
  have p := w.2.1
  omega

end
end EpsNets3D.Transversals.CurveOrder
