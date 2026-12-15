module

public import EpsNetsAnalysis.Transversals.Fusion16.Place
public import EpsNetsAnalysis.Transversals.Fusion16.Shell
public import EpsNetsAnalysis.Transversals.Fusion16.Payments

@[expose] public section

namespace EpsNets3D.Transversals.Fusion16
noncomputable section
open scoped Classical
open Finset

open Real Shared Nav

variable {I J A B X U V W Y : Type} {n d k m : ℕ} {u : Bool} {a b H F Z : ℝ}

open Embedding16


variable [Fintype Y] {R S : X → X → Prop} (E : Join X U V) (T : Encoded R S Y H)
  (L : Shell U n) (e : Y ⊕ Fin 3 ↪ Fin d)


def bundle (v : V) : Y ⊕ Fin 3 → ℝ :=
  Sum.elim (fun x => pair ((6*(n:ℝ)) • T.position x) 0)
    (fun u => pair 0 (L.site u)) (E.symm v)

theorem bundle_old (x : X) : bundle E T L (old E x) =
    pair ((6*(n:ℝ)) • T.position x) 0 := by simp [bundle,old]

theorem bundle_new (u : U) : bundle E T L (fresh E u) =
    pair 0 (L.site u) := by simp [bundle,fresh]

theorem bundled_inj : Function.Injective (bundle E T L) := by
  have p : (6*(n:ℝ))^2 > 0 := L.below.trans L.above
  have a : 6*(n:ℝ) ≠ 0 := fun q => by rw [q] at p;norm_num at p
  have b (v : U) : L.site v ≠ 0 := by
    intro g
    have q := L.same v
    rw [g,zero_left] at q
    exact L.below.ne q
  intro i j
  obtain ⟨x,rfl⟩ := E.surjective i
  obtain ⟨y,rfl⟩ := E.surjective j
  rcases x with x|v <;> rcases y with y|w <;> intro l
  · apply congrArg E
    apply congrArg Sum.inl
    apply T.injective
    funext i
    exact mul_left_cancel₀ a (show 6*(n:ℝ) * T.position x i =
      6*(n:ℝ) * T.position y i from (by simpa [bundle,pair] using congrFun l (.inl i)))
  · exact (b w (funext fun i => by simpa [bundle,pair] using congrFun l.symm (.inr i))).elim
  · exact (b v (funext fun i => by simpa [bundle,pair] using congrFun l (.inr i))).elim
  apply congrArg E
  apply congrArg Sum.inr
  exact L.injective (funext fun i => by simpa [bundle,pair] using congrFun l (.inr i))

def mapSites := place e ∘ bundle E T L

theorem map_injective : Function.Injective (mapSites E T L e) :=
  (place_injective e).comp (bundled_inj E T L)

theorem map_short (h : 1 ≤ H) : short (mapSites E T L e) (6*n*H) := by
  have t : 0 ≤ H := by linarith
  apply short_place _ _ (by positivity)
  intro v i
  obtain ⟨x,rfl⟩ := E.surjective v
  rcases x with x|u <;> rcases i with i|i
  · rw [show E (.inl x)=old E x from rfl,bundle_old]
    obtain ⟨z,g⟩ := T.integral x i
    change ∃ z : ℤ,6*(n:ℝ)*T.position x i=z ∧ |6*(n:ℝ)*T.position x i| ≤ _
    refine ⟨6*n*z,by rw [g];push_cast;rfl,?_⟩
    rw [abs_mul,abs_of_nonneg (by positivity : 0 ≤ 6*(n:ℝ))]
    exact mul_le_mul_of_nonneg_left (T.bounded x i) (by positivity)
  · exact ⟨0,by simp [bundle,pair],by simp only [bundle,Equiv.symm_apply_apply,Sum.elim_inl,pair,
        Pi.zero_apply,Sum.elim_inr,abs_zero];positivity⟩
  · exact ⟨0,by simp [bundle,pair],by simp only [bundle,Equiv.symm_apply_apply,Sum.elim_inr,pair,
        Pi.zero_apply,Sum.elim_inl,abs_zero];positivity⟩
  obtain ⟨z,r,c⟩ := L.integral u i
  rw [show E (.inr u)=fresh E u from rfl,bundle_new]
  exact ⟨z,r,c.trans (by nlinarith [Nat.cast_nonneg (α:=ℝ) n])⟩

end
end EpsNets3D.Transversals.Fusion16
