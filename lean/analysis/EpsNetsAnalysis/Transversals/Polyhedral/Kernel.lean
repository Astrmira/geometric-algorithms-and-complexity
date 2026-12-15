module

public import EpsNetsAnalysis.Transversals.Polyhedral.Fit

@[expose] public section

namespace EpsNets3D.Transversals.Polyhedral
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module
variable {E F I J : Type} [AddCommGroup E] [Module ℝ E] [AddCommGroup F] [Module ℝ F]

variable {P : I → Form E} {s u : Finset I} {i : I} {x y c : E} {d : ℕ}


def UniqueLine (f : E →ₗ[ℝ] F) (x : E) :=
  ∀ y,f y=0 → ∃ t : ℝ,y=t • x

theorem one_form (a : x ≠ 0) : ∃ g : Form E,g x ≠ 0 := by
  obtain ⟨g,p,_⟩ := Submodule.exists_le_ker_of_notMem (p:=⊥)
    (K:=ℝ) (v:=x) (by simpa using a)
  exact ⟨g,p⟩

theorem pin {f : E →ₗ[ℝ] F} {g : Form E} (a : g x ≠ 0) (b : UniqueLine f x) :
    Function.Injective (f.prod g) := by
  apply LinearMap.ker_eq_bot.mp
  rw [LinearMap.ker_eq_bot']
  intro y h
  obtain ⟨t,rfl⟩ := b y (congrArg Prod.fst h)
  have l : g (t • x)=0 := congrArg Prod.snd h
  rw [map_smul,smul_eq_mul] at l
  rw [(mul_eq_zero.mp l).resolve_right a,zero_smul]

theorem pin_surj {f : E →ₗ[ℝ] F} {g : Form E} (a : g x ≠ 0) (e : f x=0)
    (b : Function.Surjective f) : Function.Surjective (f.prod g) := by
  rintro ⟨y,t⟩
  obtain ⟨z,rfl⟩ := b y
  refine ⟨z+((t-g z)/g x) • x,?_⟩
  apply Prod.ext
  · change f (_+_)=f z
    rw [map_add,map_smul,e,smul_zero,add_zero]
  · change g (_+_)=t
    rw [map_add,map_smul,smul_eq_mul,div_mul_cancel₀ _ a]
    ring

variable [FiniteDimensional ℝ E] [FiniteDimensional ℝ F]

theorem one_kernel {f : E →ₗ[ℝ] F} (a : x ≠ 0) (e : f x=0)
    (d : finrank ℝ E=finrank ℝ F+1) :
    UniqueLine f x ↔ Function.Surjective f := by
  obtain ⟨g,m⟩ := one_form a
  have j := LinearMap.injective_iff_surjective_of_finrank_eq_finrank
    (f:=f.prod g) (by rw [finrank_prod,finrank_self];exact d)
  constructor
  · intro u y
    obtain ⟨z,w⟩ := j.mp (pin m u) (y,0)
    exact ⟨z,congrArg Prod.fst w⟩
  intro s y h
  refine ⟨g y/g x,j.mpr (pin_surj m e s) ?_⟩
  apply Prod.ext
  · change f y=f (_ • x)
    rw [map_smul,h,e,smul_zero]
  · change g y=g (_ • x)
    rw [map_smul,smul_eq_mul,div_mul_cancel₀ _ m]

end
end EpsNets3D.Transversals.Polyhedral
