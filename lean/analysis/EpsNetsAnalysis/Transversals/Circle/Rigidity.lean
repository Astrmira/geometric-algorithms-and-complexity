module

public import EpsNetsAnalysis.Transversals.Circle.Sharp
public import EpsNetsAnalysis.Transversals.Circle.Frame
public import EpsNetsAnalysis.Transversals.Navigation.Sweep

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

theorem six_spacing (i j : Fin 6) (a : i ≠ j) : 1 ≤ arc (regular 6 i) (regular 6 j) := by
  have h : i.val ≠ j.val := fun e => a (Fin.ext e)
  have e (k : Fin 6) : regular 6 k = k.val := by rw [regular];norm_num
  rw [e,e,arc]
  have r : i.val + 1 ≤ j.val ∨ j.val + 1 ≤ i.val := by omega
  have l : (i.val:ℝ)+1 ≤ j.val ∨ (j.val:ℝ)+1 ≤ i.val := by exact_mod_cast r
  have w : (i.val:ℝ) ≤ 5 := by exact_mod_cast (show i.val ≤ 5 by omega)
  rcases l with l|l <;> split <;> linarith [Nat.cast_nonneg (α:=ℝ) j.val]

theorem regular_hexagon : Frame (polygon 6) := by
  refine ⟨(polygon_round 6).2,?_⟩
  intro i j a
  by_contra! e
  have g : Eucl (polygon 6) i j := edge_iff.mpr (by
    rw [dist_zero_left,(polygon_round 6).2];exact e)
  rw [polygon_table] at g
  rcases g with g|g
  · exact (six_spacing i j a).not_gt g
  rcases opposite (regular 6 i) (regular 6 j) with z|z
  · linarith [six_spacing j i a.symm]
  exact a (reg_inj 6 z)

theorem kiss_two : kiss (Space 2) = 6 := by
  apply le_antisymm
  · obtain ⟨A,h,r⟩ := kissing_config (Space 2)
    have v : Frame (fun i : A => i.val) := ⟨fun i => h.unit _ i.property,
      fun i j g => h.sep _ i.property _ j.property (fun a => g (Subtype.ext a))⟩
    simpa [r] using v.six
  let A := univ.image (polygon 6)
  have v : Spherical A := by
    constructor
    · intro u t
      obtain ⟨i,_,rfl⟩ := mem_image.mp t
      exact regular_hexagon.one i
    · intro u t w b e
      obtain ⟨i,_,rfl⟩ := mem_image.mp t
      obtain ⟨j,_,rfl⟩ := mem_image.mp b
      exact regular_hexagon.far i j (fun g => e (congrArg _ g))
  have h := v.le
  rw [show A.card=6 by rw [show A=univ.image (polygon 6) from rfl,
    card_image_of_injective _ (polygon_round 6).1,card_univ,Fintype.card_fin]] at h
  exact h

theorem rigidity [Fintype I] {x : I → Space 2} (a : Valid x) (n : 6 ≤ opt (Eucl x)) :
    opt (Eucl x) = 6 ∧ ∃ (f : Fin 6 → I) (y r : ℝ), Function.Injective f ∧
      0 < r ∧ (∀ i, r ≤ ‖x i‖) ∧ ∀ j, x (f j) = r • unit (y+j.val) := by
  refine ⟨(a.kissing.trans (kiss_two.le)).antisymm n,?_⟩
  obtain ⟨S,h⟩ := a.sweep
  have v : Frame (fun i : S => axis (x i.val)) :=
    ⟨fun i => axis_norm (a _),fun i j g => (h.far _ i.property _ j.property
      (fun e => g (Subtype.ext e))).1⟩
  obtain ⟨y,t,k⟩ := v.hex (by rw [Fintype.card_coe];exact n.trans h.cover.opt_le)
  let f := Subtype.val ∘ t
  have inj : Function.Injective f := Subtype.val_injective.comp t.injective
  have e (i : Fin 6) : axis (x (f i)) = unit (y+i.val) := k i
  have same (i j : Fin 6) (b : i.val+1=j.val) : ‖x (f i)‖ = ‖x (f j)‖ := by
    have m : f i ≠ f j := fun w => by have := inj w;subst j;omega
    refine (h.far _ (t i).property _ (t j).property m).2 ?_
    change dist (axis (x (f i))) (axis (x (f j))) = 1
    rw [e,e,←b,Nat.cast_add,Nat.cast_one,←add_assoc,chord]
  have q (i : Fin 6) : ‖x (f i)‖ = ‖x (f 0)‖ := by
    induction i using Fin.induction with
    | zero => rfl
    | succ i ih => exact (same i.castSucc i.succ rfl).symm.trans ih
  refine ⟨f,y,_,inj,norm_pos_iff.mpr (a (f 0)),?_,?_⟩
  · intro i
    obtain ⟨j,u,_,w⟩ := h.near i
    obtain ⟨l,b⟩ := t.surjective ⟨j,u⟩
    have m : f l = j := congrArg Subtype.val b
    rw [←q l,m]
    exact w
  intro j
  rw [←q j,←e,axis,smul_inv_smul₀ (norm_ne_zero_iff.mpr (a _))]

end
end EpsNets3D.Transversals.Circle
