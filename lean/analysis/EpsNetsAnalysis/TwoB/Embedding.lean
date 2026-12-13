module

public import EpsNetsAnalysis.TwoB.Construction
public import EpsNetsAnalysis.FatEllipsesUnconditional

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} [Fintype X] [Fintype V]


def Curve.poly (v : Curve) (κ : ℝ) : CubicPoly := ⟨-κ*v.b^2, v.b,-v.a,-v.c⟩

theorem Curve.eval_eq (v : Curve) (κ x : ℝ) (hx : 0 < x) :
    (v.poly κ).eval x = x^2 * v.score κ x := by
  unfold poly CubicPoly.eval score raw
  dsimp
  field_simp
  ring

variable {J : Type} {D : Layout J} {L : J → ℝ} {κ ε G : ℝ}

/-- 同横标甚至同迹的各行也要变成互不相同的点。 -/
theorem select_distinct (U : X → Set ℝ) (h : ∀ i, (U i).Infinite) :
    ∃ z : X → ℝ, Function.Injective z ∧ ∀ i, z i ∈ U i := by
  have sel (A : Finset X) :
      ∃ z : X → ℝ, Set.InjOn z ↑A ∧ ∀ i ∈ A, z i ∈ U i := by
    induction A using Finset.induction_on with
    | empty => exact ⟨fun _ => 0, by simp⟩
    | @insert x B e ih =>
      obtain ⟨z,inj,g⟩ := ih
      obtain ⟨t,ht,out⟩ := (h x).exists_notMem_finset (B.image z)
      have u (i : X) (hi : i ∈ B) : Function.update z x t i = z i :=
        Function.update_of_ne (fun eq : i = x => e (eq ▸ hi)) _ _
      refine ⟨Function.update z x t,?_,?_⟩
      · rw [coe_insert,Set.injOn_insert (by simpa using e)]
        constructor
        · intro i hi j hj hij
          rw [u i hi,u j hj] at hij
          exact inj hi hj hij
        · rintro ⟨i,hi,hEq⟩
          rw [u i hi,Function.update_self] at hEq
          exact out (mem_image.mpr ⟨i,hi,hEq⟩)
      · intro i hi
        rcases mem_insert.mp hi with rfl|hi
        · simpa using ht
        · rw [u i hi]
          exact g _ hi
  simpa using sel univ

theorem Chart.separators (T : Chart D L κ ε G) (j : D.Row) :
    {z : ℝ | ∀ i, (z < (T.v i).score κ (T.x j) ↔ D.hit j i) ∧
       z ≠ (T.v i).score κ (T.x j)}.Infinite := by
  let f := fun i => (T.v i).score κ (T.x j)
  let B := (univ.filter fun i => ¬D.hit j i).image f
  let A := insert (-3) B
  obtain ⟨a,ha,ma⟩ := exists_max_image A id (by exact ⟨-3,mem_insert_self ..⟩)
  have hi (i : D.Item) (h : ¬D.hit j i) : f i ≤ a :=
    ma _ (mem_insert_of_mem (mem_image.mpr ⟨i,mem_filter.mpr ⟨mem_univ _,h⟩,rfl⟩))
  have lo (i : D.Item) (h : D.hit j i) : a < f i := by
    rcases mem_insert.mp ha with e | b
    · rw [e]
      exact lt_of_lt_of_le (by norm_num) (T.member j i h)
    · obtain ⟨k,hk,rfl⟩ := mem_image.mp b
      exact T.strict _ _ _ h (mem_filter.mp hk).2
  obtain ⟨ρ,hr,hb⟩ := small_bound
    (fun i : {i // D.hit j i} => f i.val - a) (fun i => sub_pos.mpr (lo _ i.property))
  apply (Set.Ioo_infinite (show a < a+ρ by linarith)).mono
  rintro z ⟨za,zb⟩ i
  change (z < f i ↔ D.hit j i) ∧ z ≠ f i
  by_cases h : D.hit j i
  · have g : ρ ≤ f i - a := hb ⟨i,h⟩
    have e : z < f i := by linarith
    exact ⟨iff_of_true e h,e.ne⟩
  · have e := (hi i h).trans_lt za
    exact ⟨iff_of_false e.not_gt h,e.ne'⟩

theorem Chart.polys (T : Chart D L κ ε G) :
    ∃ Q : D.Row → ℝ × ℝ, Function.Injective Q ∧
      (∀ j, (Q j).1 = T.x j) ∧
      ∀ j i, ((Q j).2 < ((T.v i).poly κ).eval (Q j).1 ↔ D.hit j i) ∧
        (Q j).2 ≠ ((T.v i).poly κ).eval (Q j).1 := by
  obtain ⟨z,inj,h⟩ := select_distinct _ T.separators
  refine ⟨fun j => (T.x j,(T.x j)^2*z j), ?_, fun _ => rfl, ?_⟩
  · intro a b e
    obtain ⟨e1,e2⟩ := Prod.mk.inj e
    rw [← e1] at e2
    exact inj (mul_left_cancel₀ (pow_ne_zero 2 (T.hx a).1.ne') e2)
  · intro j i
    have pos := pow_pos (T.hx j).1 2
    dsimp
    rw [Curve.eval_eq _ _ _ (T.hx j).1, mul_lt_mul_iff_right₀ pos]
    exact ⟨(h j i).1,fun he => (h j i).2 (mul_left_cancel₀ pos.ne' he)⟩

def stretch (d : ℝ) (p : ℝ × ℝ) : ℝ × ℝ := (d*p.1,p.2)

theorem stretch_inj {d : ℝ} (hd : 0 < d) : Function.Injective (stretch d) := by
  rintro ⟨a,b⟩ ⟨u,v⟩ e
  obtain ⟨p,q⟩ := Prod.mk.inj e
  exact Prod.ext (mul_left_cancel₀ hd.ne' p) q

def stretched {d : ℝ} (hd : 0 < d) (E : SemiAxisEllipse2 ℝ) : SemiAxisEllipse2 ℝ :=
  ⟨d*E.cx, E.cy, d*E.a, E.b, mul_pos hd E.a_pos, E.b_pos⟩

theorem stretch_iff {d : ℝ} (hd : 0 < d) (E : SemiAxisEllipse2 ℝ) (p : ℝ × ℝ) :
    (stretched hd E).contains (stretch d p) ↔ E.contains p := by
  have e : (d*p.1-d*E.cx)/(d*E.a) = (p.1-E.cx)/E.a := by
    rw [← mul_sub,mul_div_mul_left _ _ hd.ne']
  simp only [stretched,stretch,SemiAxisEllipse2.contains,e]

/-- 轴比严格位于桶内，同时含有公共内点。 -/
abbrev Bucket (lo hi : ℝ) := {E : SemiAxisEllipse2 ℝ //
  lo*E.b < E.a ∧ E.a < hi*E.b ∧ E.contains (0,0)}

def inside {lo hi : ℝ} (E : Bucket lo hi) (p : ℝ × ℝ) := E.val.contains p

theorem table_to_bucket {lo hi : ℝ} (hl : 0 < lo) (hh : lo < hi)
    (Q : X → ℝ × ℝ) (hQ : Function.Injective Q) (C : V → CubicPoly) :
    ∃ (P : X → ℝ × ℝ) (F : V → Bucket lo hi), Function.Injective P ∧
      ∀ x i, inside (F i) (P x) ↔ (Q x).2 < (C i).eval (Q x).1 := by
  let d := (lo+hi)/2
  have hd : 0 < d := by unfold d; linarith
  let η := (hi-d)/(2*d)
  have hp : 0 < η := div_pos (by unfold d; linarith) (by positivity)
  have e : d*(1+η) < hi := by
    have eq : d*(1+η) = d+(hi-d)/2 := by unfold η; field_simp
    rw [eq]
    unfold d
    linarith
  let g := Fintype.equivFin X
  let k := Fintype.equivFin V
  obtain ⟨p,f,inj,a,t⟩ := cubic_hypographs_embed_in_almost_circular_ellipses η hp
    (Q ∘ g.symm) (hQ.comp g.symm.injective) (C ∘ k.symm)
  have good (i : V) :
      lo*(stretched hd (f (k i))).b < (stretched hd (f (k i))).a ∧
      (stretched hd (f (k i))).a < hi*(stretched hd (f (k i))).b ∧
      (stretched hd (f (k i))).contains (0,0) := by
    obtain ⟨b,c,u⟩ := a (k i)
    refine ⟨lt_of_lt_of_le (mul_lt_mul_of_pos_right
      (show lo < d by unfold d; linarith) (f (k i)).b_pos)
      (mul_le_mul_of_nonneg_left b hd.le),?_,?_⟩
    · have m := mul_lt_mul_of_pos_right e (f (k i)).b_pos
      rw [mul_assoc] at m
      exact (mul_le_mul_of_nonneg_left c hd.le).trans_lt m
    · simpa [stretch] using (stretch_iff hd _ _).mpr u
  refine ⟨stretch d ∘ p ∘ g, fun i => ⟨_,good i⟩,
    (stretch_inj hd).comp (inj.comp g.injective), fun x i => ?_⟩
  apply (stretch_iff hd _ _).trans
  simpa only [Function.comp_apply,Equiv.symm_apply_apply] using t (g x) (k i)

end
end EpsNets3D.TwoB
