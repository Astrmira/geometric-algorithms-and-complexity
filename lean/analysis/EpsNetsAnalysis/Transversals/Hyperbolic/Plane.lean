module

public import EpsNetsAnalysis.Transversals.Hyperbolic.Klein
public import EpsNetsAnalysis.Transversals.Hyperbolic.Scale
public import EpsNetsAnalysis.Transversals.Clones.Supremum

@[expose] public section

namespace EpsNets3D.Transversals.Hyp
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology
variable {I J K H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x y z : I → H} {u v w : H} {r s m a b : ℝ} {d n : ℕ}

def gaps (d : ℕ) : Set ℝ :=
  {z | ∃ (I : Type) (_ : Fintype I) (_ : Nonempty I) (A : ℝ × Space d) (f : I → ℝ × Space d),
    Surface A ∧ (∀ i, Surface (f i)) ∧ Function.Injective f ∧ (∀ i, f i ≠ A) ∧
      gap (compare A f) = z}

def qgaps (d : ℕ) : Set ℝ :=
  {z | ∃ (I : Type) (_ : Fintype I) (_ : Nonempty I) (f : I → ℝ × Space d),
    Configuration f ∧ gap (compare (source _) f) = z}

theorem q_subset : qgaps d ⊆ gaps d := by
  rintro _ ⟨I,l,n,f,h,rfl⟩
  exact ⟨I,l,n,_,f,base,h.form,h.distinct,h.away,rfl⟩

theorem plane : IsLUB (qgaps 2) 2 ∧ IsLUB (gaps 2) 2 := by
  have t : 2 ∈ upperBounds (gaps 2) := by
    rintro _ ⟨I,u,v,A,f,h,g,_,l,rfl⟩
    exact planar (by simp [Space]) h g l
  have c : IsLUB (qgaps 2) 2 := by
    refine ⟨fun _ e => t (q_subset e),?_⟩
    intro b h
    by_contra! e
    have a : 0 < 2-b := by linarith
    obtain ⟨m,u⟩ := exists_nat_gt (max (2/(2-b)) 2)
    rw [max_lt_iff] at u
    have k : 2 ≤ m := by exact_mod_cast u.2.le
    have : NeZero m := ⟨by omega⟩
    obtain ⟨x,v,r,f,_,_⟩ := Clone.thin_annulus (by norm_num : (1:ℝ)<2) k
    obtain ⟨y,z,o⟩ := transfer v.valid v.inj v.exact
    have w : gap (compare (source _) y) ≤ b := h ⟨_,inferInstance,inferInstance,y,z,rfl⟩
    rw [o,gap,r,f,Nat.cast_ofNat,div_div_eq_mul_div,div_le_iff₀ (by positivity)] at w
    linarith [(div_lt_iff₀ a).mp u.1]
  exact ⟨c,t,fun _ h => c.2 fun _ z => h (q_subset z)⟩

end
end EpsNets3D.Transversals.Hyp
