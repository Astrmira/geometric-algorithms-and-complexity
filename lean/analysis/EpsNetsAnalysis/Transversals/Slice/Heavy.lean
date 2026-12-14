module

public import EpsNetsAnalysis.Transversals.Slice.Reduction

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Precision Shallow Real
variable {I J α ρ : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b : ℕ} {t : ℝ} {R : ρ → α → Prop} {f g : I → ℝ} {P : Finset α}


variable [Nonempty I]

theorem all_heavy (h : 1 ≤ b) (T : 1 ≤ t) (v : Lifted R 4) (x : I → α)
    (p : ∀ q,∃ A,Regular b A f g ∧ ∀ i,R q (x i) ↔ A.hit (f i) (g i))
    (a : FewInputs b I ρ) :
    ∃ V : Finset I,(V.card:ℝ) ≤ constant*(t*(1+log b)) ∧
      ∀ q,(Fintype.card I:ℝ) ≤ (univ.filter (fun i => R q (x i))).card*t →
        ∃ i ∈ V,R q (x i) := by
  let A := fun q => univ.filter fun i => R q (x i)
  let H := univ.filter fun Y : Finset I =>
    (Fintype.card I:ℝ) ≤ Y.card*t ∧ ∃ q,A q=Y
  have r (j : H) := (mem_filter.mp j.property).2
  choose q m using fun j => (r j).2
  have e : Function.Injective q := by
    intro i j eq
    exact Subtype.ext ((m i).symm.trans ((congrArg A eq).trans (m j)))
  have w (j : H) (i) : i ∈ j.val ↔ R (q j) (x i) := by
    rw [←m j]
    simp [A]
  obtain ⟨V,c,y⟩ := reduced h T v x p a (fun j : H => j.val) e w (fun j => (r j).1)
  refine ⟨V,c,fun Q t => ?_⟩
  have u : A Q ∈ H := mem_filter.mpr ⟨mem_univ _,t,Q,rfl⟩
  obtain ⟨i,d,z⟩ := y ⟨A Q,u⟩
  exact ⟨i,d,(mem_filter.mp z).2⟩

theorem for_sites (h : 1 ≤ b) (T : 1 ≤ t) (v : Lifted R 4) (n : P.Nonempty)
    {f g : P → ℝ} (p : ∀ q,∃ A,Regular b A f g ∧ ∀ i : P,R q i.val ↔ A.hit (f i) (g i))
    (a : FewInputs b P ρ) :
    ∃ V : Finset α,StrongNetAtLeast R (1/t) P V ∧ (V.card:ℝ) ≤ constant*(t*(1+log b)) := by
  have : Nonempty P := n.to_subtype
  obtain ⟨V,c,r⟩ := all_heavy h T v (fun i : P => i.val) p a
  refine ⟨V.image Subtype.val,⟨?_,?_⟩,(Nat.cast_le.mpr card_image_le).trans c⟩
  · intro i m
    obtain ⟨j,_,rfl⟩ := mem_image.mp m
    exact j.property
  intro Q m
  have e : (univ.filter (fun i : P => R Q i.val)).image Subtype.val = P.filter (R Q) := by
    ext i
    simp [and_comm]
  rw [←e,card_image_of_injective _ Subtype.val_injective,one_div,inv_mul_le_iff₀ (by linarith),
    mul_comm t] at m
  obtain ⟨i,j,k⟩ := r Q (by rwa [Fintype.card_coe])
  exact ⟨i.val,mem_image_of_mem _ j,k⟩


end
end EpsNets3D.Transversals.Slice
