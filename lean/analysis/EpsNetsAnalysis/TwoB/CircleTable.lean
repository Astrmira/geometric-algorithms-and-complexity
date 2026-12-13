module

public import EpsNetsAnalysis.TwoB.CirclePosition

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset

open Upper Filter Topology

variable {I J : Type} {u v l h ρ : ℝ}

def Prominent (u v ρ : ℝ) (S : Finset Pt) :=
  ∀ p ∈ S, closeTo u v ρ p ∧ ∃ a b : ℝ, 0 < a ∧ 0 < b ∧
    ∀ q ∈ S, p ≠ q → lin a b q < lin a b p

def Placed (u v ρ : ℝ) (p : I → Pt) :=
  ∀ i, closeTo u v ρ (p i) ∧ ∃ a b : ℝ, 0 < a ∧ 0 < b ∧
    ∀ j, i ≠ j → lin a b (p j) < lin a b (p i)

theorem Placed.inj {p : I → Pt} (m : Placed u v ρ p) : Function.Injective p := by
  intro i j e
  by_contra n
  obtain ⟨a,b,_,_,x⟩ := (m i).2
  exact (x j n).ne (congrArg _ e.symm)

theorem Placed.image {p : I → Pt} (m : Placed u v ρ p) (S : Finset I) :
    Prominent u v ρ (S.image p) := by
  intro x e
  obtain ⟨i,_,rfl⟩ := mem_image.mp e
  obtain ⟨d,a,b,g,k,v⟩ := m i
  refine ⟨d,a,b,g,k,fun y h n => ?_⟩
  obtain ⟨j,_,rfl⟩ := mem_image.mp h
  exact v _ (fun l => n (congrArg p l))

abbrev Family (l h u v ρ : ℝ) := {E : Ell // Near l h u v ρ E}

def query (l h u v ρ : ℝ) (d : Bool) (E : Family l h u v ρ) (p : Pt) :=
  hit d E.val p

theorem strict_hit {b : Prop} {E : Ell} {p : Pt} (d : Bool)
    (m : strictMatch b E p) : hit d E p ↔ b := by
  cases d
  · exact ⟨fun x => by_contra fun y => (m.2 y).not_ge (le_of_lt x),m.1⟩
  · exact ⟨fun x => by_contra fun y => (m.2 y).not_ge x,fun x => (m.1 x).le⟩

variable [Fintype I] [Fintype J] {Q : I → Pt} {C : J → CubicPoly}

/-- 先选横向尺度，再任意缩小扰动的幅度。两级量词都对整张有限表成立。 -/
theorem patch_limit (hu : 0 < u) (hv : 0 < v) (lo : l*v < u) (hi : u < h*v) (b : 0 < ρ)
    (a : Function.Injective (fun i => (Q i).1)) (B : J → I → Prop)
    (e : ∀ i j, separate (B j i) ((Q i).2 - (C j).eval (Q i).1)) :
    ∀ᶠ t in 𝓝[>] (0:ℝ), ∀ᶠ r in 𝓝[>] (0:ℝ),
      Placed u v ρ (data u v t r ∘ Q) ∧
      ∃ F : J → Family l h u v ρ, ∀ i j,
        strictMatch (B j i) (F j).val (data u v t r (Q i)) := by
  have w := eventually_all.mpr fun i => initial_close (Q i) u v b
  have q := eventually_all.mpr fun i => eventually_all.mpr fun j =>
    keep_sign (cont_initial (Q i) (C j)).continuousAt
      (b := B j i) (by rw [residual_zero]; exact e i j)
  have pos : ∀ᶠ t in 𝓝[>] (0:ℝ), 0 < t := self_mem_nhdsWithin
  filter_upwards [pos,w,q] with t pt wt qt
  have c := eventually_all.mpr fun i => final_close (wt i)
  have d : ∀ᶠ r in 𝓝[>] (0:ℝ), ∀ i j, i ≠ j →
      lin (nx u t (Q i)) (ny v t (Q i)) (data u v t r (Q j)) <
      lin (nx u t (Q i)) (ny v t (Q i)) (data u v t r (Q i)) := by
    refine eventually_all.mpr fun i => eventually_all.mpr fun j => ?_
    by_cases z : i = j
    · exact Eventually.of_forall fun _ k => (k z).elim
    exact (support_persists (p := Q i) (q := Q j) hu hv pt (fun h => z (a h))).mono
      fun _ v _ => v
  have ok := eventually_all.mpr fun i => eventually_all.mpr fun j =>
    keep_sign (cont_final (Q i) t (C j)).continuousAt (qt i j)
  have f := eventually_all.mpr fun j => near_draw t (C j) hu hv lo hi b
  filter_upwards [pos,c,d,ok,f] with r pr cr dr mr fr
  choose a g sm using fr
  refine ⟨fun i => ⟨cr i,nx u t (Q i),ny v t (Q i),div_pos (wt i).1 hu,
    div_pos (wt i).2.1 hv,dr i⟩,fun j => ⟨_,sm j⟩,?_⟩
  exact fun i j => signs hu hv pt pr (a j) (g j) (mr i j)

/-- 允许三次式过非成员行。先把每行的高度微抬，再把横标移成互异。 -/
theorem strict_cubics (Q : I → Pt) (C : J → CubicPoly) :
    ∃ R : I → Pt, Function.Injective (fun i => (R i).1) ∧
      ∀ i j, separate ((Q i).2 < (C j).eval (Q i).1) ((R i).2 - (C j).eval (R i).1) := by
  let B (j) (i) := (Q i).2 < (C j).eval (Q i).1
  have pos : ∀ᶠ t in 𝓝[>] (0:ℝ), 0 < t := self_mem_nhdsWithin
  have pre : ∀ᶠ t in 𝓝[>] (0:ℝ), ∀ i j,
      separate (B j i) ((Q i).2+t-(C j).eval (Q i).1) := by
    refine eventually_all.mpr fun i => eventually_all.mpr fun j => ?_
    by_cases e : B j i
    · have y := (shift_limit (Q i).2 1).eventually_lt_const e
      refine y.mono fun r m => ⟨fun _ => sub_neg.mpr ?_,fun n => (n e).elim⟩
      simpa only [one_mul] using m
    exact pos.mono (fun r m => ⟨fun h => (e h).elim,fun _ =>
      sub_pos.mpr ((le_of_not_gt e).trans_lt (lt_add_of_pos_right _ m))⟩)
  obtain ⟨t,ht⟩ := pre.exists
  let d (i : I) : ℝ := ((Fintype.equivFin I i).val:ℝ)
  have u : Function.Injective d := fun _ _ v =>
    (Fintype.equivFin I).injective (Fin.ext (Nat.cast_injective (R := ℝ) v))
  have ok := eventually_all.mpr fun i => eventually_all.mpr fun j =>
    keep_sign (f := fun r => (Q i).2+t-(C j).eval ((Q i).1+d i*r)) (b := B j i)
      (by unfold CubicPoly.eval; fun_prop) (by simpa using ht i j)
  obtain ⟨r,z,w⟩ := (ok.and (shift_injective (fun i => (Q i).1) u)).exists
  exact ⟨fun i => ((Q i).1+d i*r,(Q i).2+t),w,z⟩

theorem table (Q : I → Pt) (C : J → CubicPoly) (hu : 0 < u) (hv : 0 < v)
    (lo : l*v < u) (hi : u < h*v) (b : 0 < ρ) :
    ∃ (p : I → Pt) (F : J → Family l h u v ρ),
      Placed u v ρ p ∧ ∀ i j, strictMatch ((Q i).2 < (C j).eval (Q i).1) (F j).val (p i) := by
  obtain ⟨R,a,m⟩ := strict_cubics Q C
  obtain ⟨t,k⟩ := (patch_limit hu hv lo hi b a _ m).exists
  obtain ⟨r,d,F,n⟩ := k.exists
  exact ⟨data u v t r ∘ R,F,d,n⟩

end
end EpsNets3D.TwoB.Patch
