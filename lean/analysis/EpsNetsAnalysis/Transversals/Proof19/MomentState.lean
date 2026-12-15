module

public import EpsNetsAnalysis.Transversals.Proof19.Shortening

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}
  {l : Option F ↪ I} {H : J → Option F ↪ I} {e : J} {A B : Finset J}

def density (H : J → Option F ↪ I) (τ : ℕ) : (I → F) → ℝ :=
  fun a => if Der H τ a then 1 else 0

def moment (H : J → Option F ↪ I) (τ : ℕ) : Exp I := eval (density H τ)

def label (H : J → Option F ↪ I) (τ t : ℕ) (a : I → F) :=
  univ.filter fun b => wt b ≤ t ∧ Der H τ (a-b)

theorem label_iff (h : Expands H τ) (z : 4*t ≤ τ) (v : wt a ≤ t) (w : wt b ≤ t) :
    label H τ t a = label H τ t b ↔ Der H τ (a-b) := by
  constructor
  · intro k
    have r : b ∈ label H τ t b := mem_filter.mpr ⟨mem_univ _,w,by rw [sub_self];apply zero_der⟩
    rw [←k] at r;exact (mem_filter.mp r).2.2
  intro k
  ext u
  simp only [label,mem_filter,mem_univ,true_and]
  refine and_congr_right fun l => stable h ?_ ?_ ?_
  · have := sub_le a u;omega
  · have := sub_le b u;omega
  rw [sub_sub_sub_cancel_right];exact k

theorem as_state (h : Expands H τ) (z : 4*t ≤ τ) : State (moment H τ) t := by
  constructor
  · simp only [moment,eval_unit,density,zero_der,↓reduceIte]
  intro f l
  apply squares l (label H τ t)
  intro a b v w
  simp only [density,label_iff h z v w]

theorem marginal (h : Expands H τ) (i : I) :
    moment H τ (bit i) = 1/Fintype.card F := by
  rw [moment,on_bit]
  have k (z : F) : density H τ (atom i z) = if z = 0 then 1 else 0 := by
    have g : Der H τ (atom i z) ↔ z = 0 := by
      constructor
      · intro u
        have p := no_single h (u.mono (by omega)) (atom_wt _ _)
        simpa [atom] using congrFun p i
      rintro rfl
      rw [show atom i (0 : F) = 0 from by ext;simp [atom]]
      exact zero_der _ _
    simp [density,g]
  simp [avg,k]

theorem total (h : Expands H τ) :
    moment H τ cost = (Fintype.card I:ℝ)/Fintype.card F := by
  rw [cost_sum,map_sum]
  simp [marginal h,div_eq_mul_inv]

end
end EpsNets3D.Transversals.Hard.Code
