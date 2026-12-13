module

public import EpsNetsAnalysis.TwoB.Instances

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


variable {r n : ℕ}

def zoom (t : ℝ) (p : ℝ × ℝ) : ℝ × ℝ := (t*p.1,t^2*p.2)
def zoomC (t : ℝ) (f : CubicPoly) : CubicPoly :=
  ⟨t^2*f.c0,t*f.c1,f.c2,f.c3/t⟩

theorem zoom_inj {t : ℝ} (ht : 0 < t) : Function.Injective (zoom t) := by
  rintro ⟨a,b⟩ ⟨c,d⟩ e
  obtain ⟨h,k⟩ := Prod.mk.inj e
  exact Prod.ext (mul_left_cancel₀ ht.ne' h) (mul_left_cancel₀ (pow_ne_zero _ ht.ne') k)

theorem zoom_eval (f : CubicPoly) (x : ℝ) {t : ℝ} (ht : 0 < t) :
    (zoomC t f).eval (t*x) = t^2 * f.eval x := by
  simp only [zoomC,CubicPoly.eval]
  field_simp

def rev (f : CubicPoly) (x u : ℝ) : ℝ :=
  u*(u*(u*f.c0 + x*f.c1) + x^2*f.c2) + x^3*f.c3

theorem zoom_eval_rev (f : CubicPoly) (x : ℝ) {s t : ℝ} (hs : 0 < s) (ht : 0 < t) :
    (zoomC s f).eval (t*x) * (s/t) = t^2 * rev f x (s/t) := by
  simp only [zoomC,CubicPoly.eval,rev]
  field_simp
  ring

open Filter Topology

namespace Isolation

variable {X V : Type}

def Away (Q : X → ℝ × ℝ) (C : V → CubicPoly) (u : ℝ) : Prop :=
  (∀ x y, u*(Q x).1 < (Q y).1) ∧
  (∀ x i, (C i).eval (u*(Q x).1) < u^2*(Q x).2) ∧
  (∀ x i, rev (C i) (Q x).1 u < u*(Q x).2)

variable {Q : X → ℝ × ℝ} {C : V → CubicPoly}

theorem tiny [Fintype X] [Fintype V] (pos : ∀ x, 0 < (Q x).1)
    (left : ∀ i, (C i).c0 < 0) (right : ∀ i, (C i).c3 < 0) : ∀ᶠ u in 𝓝 (0:ℝ), Away Q C u := by
  unfold Away
  simp only [eventually_and, eventually_all]
  refine ⟨fun x y => ?_, fun x i => ?_, fun x i => ?_⟩
  · apply ContinuousAt.eventually_lt (by fun_prop) (by fun_prop)
    simpa using pos y
  · apply ContinuousAt.eventually_lt (by unfold CubicPoly.eval; fun_prop) (by fun_prop)
    simpa [CubicPoly.eval] using left i
  · apply ContinuousAt.eventually_lt (by unfold rev; fun_prop) (by fun_prop)
    simpa [rev] using mul_neg_of_pos_of_neg (pow_pos (pos x) 3) (right i)

theorem sizes [Fintype X] [Fintype V] (pos : ∀ x, 0 < (Q x).1)
    (left : ∀ i, (C i).c0 < 0) (right : ∀ i, (C i).c3 < 0) (k : ℕ) :
    ∃ t : Fin k → ℝ, (∀ i, 0 < t i) ∧ ∀ i j, i < j → Away Q C (t i/t j) := by
  obtain ⟨ε,he,w⟩ := Metric.eventually_nhds_iff.mp (tiny pos left right)
  let d := 1+1/ε
  have hp : 1 < d := by unfold d; exact lt_add_of_pos_right _ (by positivity)
  have hd : 0 < d := by linarith
  refine ⟨fun i => d^i.val,fun _ => by positivity, fun i j h => w ?_⟩
  rw [Real.dist_eq,sub_zero,abs_of_pos (by positivity)]
  have a : d^i.val*d ≤ d^j.val := by
    rw [← pow_succ]
    exact pow_le_pow_right₀ hp.le h
  have b : 1 < ε*d := by unfold d; field_simp; linarith
  apply (div_lt_iff₀ (by positivity)).mpr
  calc
    _ < d^i.val*(ε*d) := lt_mul_of_one_lt_right (by positivity) b
    _ = ε*(d^i.val*d) := by ring
    _ ≤ _ := mul_le_mul_of_nonneg_left a he.le


theorem Away.lt {s t : ℝ} (a : Away Q C (s/t))
    (ht : 0 < t) (x y : X) : (zoom s (Q x)).1 < (zoom t (Q y)).1 := by
  have h := a.1 x y
  rw [div_mul_eq_mul_div, div_lt_iff₀ ht] at h
  exact h.trans_eq (mul_comm _ _)

theorem Away.exclude {s t : ℝ} (a : Away Q C (s/t))
    (hs : 0 < s) (ht : 0 < t) (x : X) (i : V) :
    (zoomC t (C i)).eval (zoom s (Q x)).1 < (zoom s (Q x)).2 ∧
    (zoomC s (C i)).eval (zoom t (Q x)).1 < (zoom t (Q x)).2 := by
  constructor
  · change (zoomC t (C i)).eval (s*(Q x).1) < s^2*(Q x).2
    have p := zoom_eval (C i) (s/t*(Q x).1) ht
    rw [show t*(s/t*(Q x).1) = s*(Q x).1 by field_simp] at p
    rw [p]
    exact (mul_lt_mul_of_pos_left (a.2.1 x i) (pow_pos ht 2)).trans_eq (by field_simp)
  · change (zoomC s (C i)).eval (t*(Q x).1) < t^2*(Q x).2
    apply (mul_lt_mul_iff_left₀ (div_pos hs ht)).mp
    rw [zoom_eval_rev _ _ hs ht]
    exact (mul_lt_mul_of_pos_left (a.2.2 x i) (pow_pos ht 2)).trans_eq (by ring)

theorem inj {k : ℕ} (hq : Function.Injective Q) {t : Fin k → ℝ}
    (hp : ∀ i, 0 < t i) (sep : ∀ i j, i < j → Away Q C (t i/t j)) :
    Function.Injective (fun p : Fin k × X => zoom (t p.1) (Q p.2)) := by
  rintro ⟨i,x⟩ ⟨j,y⟩ h
  have eq : (zoom (t i) (Q x)).1 = (zoom (t j) (Q y)).1 := congrArg Prod.fst h
  rcases lt_trichotomy i j with l|e|g
  · exact ((sep i j l).lt (hp j) x y).ne eq |>.elim
  · subst j
    exact Prod.ext rfl (hq (zoom_inj (hp i) h))
  · exact ((sep j i g).lt (hp i) y x).ne eq.symm |>.elim

theorem compare {k : ℕ} {t : Fin k → ℝ}
    (hp : ∀ i, 0 < t i) (sep : ∀ i j, i < j → Away Q C (t i/t j))
    (l j : Fin k) (x : X) (i : V) :
    (zoom (t l) (Q x)).2 < (zoomC (t j) (C i)).eval (zoom (t l) (Q x)).1 ↔
      l = j ∧ (Q x).2 < (C i).eval (Q x).1 := by
  rcases lt_trichotomy l j with a|e|a
  · exact iff_of_false ((sep _ _ a).exclude (hp l) (hp j) x i).1.not_gt (fun h => a.ne h.1)
  · subst l
    simp only [zoom,zoom_eval _ _ (hp j),mul_lt_mul_iff_right₀ (pow_pos (hp j) 2),true_and]
  · exact iff_of_false ((sep _ _ a).exclude (hp j) (hp l) x i).2.not_gt (fun h => a.ne h.1.symm)

end Isolation

namespace Obstruction

theorem thin_fiber {X : Type} {k : ℕ} (hk : 0 < k) (S : Finset (Fin k × X))
    (h : 100000*S.card ≤ k*n) :
    ∃ i : Fin k, 100000*(S.filter (fun p => p.1 = i)).card ≤ n := by
  let _ : Nonempty (Fin k) := ⟨⟨0,hk⟩⟩
  have a := sum_card_fiberwise_eq_card_filter S univ (fun p => p.1)
  simp only [mem_univ,filter_true] at a
  have b : (∑ i : Fin k, 100000*(S.filter fun p => p.1 = i).card) ≤ ∑ _ : Fin k, n := by
    rw [← mul_sum,a,sum_const,card_univ,Fintype.card_fin,smul_eq_mul]
    exact h
  obtain ⟨i,_,e⟩ := exists_le_of_sum_le univ_nonempty b
  exact ⟨i,e⟩

/-- 在三次表上隔离副本。随后只需对整个有限表调用一次椭圆嵌入。 -/
theorem copies (T : Obstruction r n) (k : ℕ) (hk : 0 < k) :
    Nonempty (Obstruction r (k*n)) := by
  let _ : Nonempty (Fin k) := ⟨⟨0,hk⟩⟩
  obtain ⟨t,hp,sep⟩ := Isolation.sizes T.pos T.left T.right k
  let Q (p : Fin k × T.X) := zoom (t p.1) (T.Q p.2)
  let C (p : Fin k × T.V) := zoomC (t p.1) (T.C p.2)
  refine ⟨⟨Fin k × T.X,Fin k × T.V,univ ×ˢ T.R,Q,C,?_,?_,?_,?_,
    univ_nonempty.product T.ne,?_,?_⟩⟩
  · intro p
    exact mul_pos (hp _) (T.pos _)
  · intro p
    exact mul_neg_of_pos_of_neg (pow_pos (hp _) _) (T.left _)
  · intro p
    exact div_neg_of_neg_of_pos (T.right _) (hp _)
  · exact Isolation.inj T.inj hp sep
  · rw [card_product,card_univ,Fintype.card_fin]
    exact Nat.mul_le_mul_left _ T.size
  · intro S s c
    obtain ⟨j,b⟩ := thin_fiber hk S c
    let W := S.filter (fun p => p.1 = j)
    have u : W.image Prod.snd ⊆ T.R := by
      intro y hy
      obtain ⟨p,hp',rfl⟩ := mem_image.mp hy
      exact (mem_product.mp (s (mem_filter.mp hp').1)).2
    obtain ⟨i,B,v,g,hB,hS⟩ := T.hard _ u
      ((Nat.mul_le_mul_left _ card_image_le).trans b)
    let f (x : T.X) := (j,x)
    refine ⟨(j,i),B.image f,?_,?_,?_,?_⟩
    · intro p a
      obtain ⟨x,hx,rfl⟩ := mem_image.mp a
      exact mem_product.mpr ⟨mem_univ _,v hx⟩
    · rw [card_image_of_injective _ (show Function.Injective f from
        fun _ _ e => congrArg Prod.snd e)]
      exact g
    · intro p a
      obtain ⟨x,hx,rfl⟩ := mem_image.mp a
      simp only [Q,f,C,zoom,zoom_eval _ _ (hp j)]
      exact mul_lt_mul_of_pos_left (hB x hx) (pow_pos (hp _) _)
    · rintro ⟨l,x⟩ hx
      rcases lt_trichotomy l j with a|e|a
      · exact ((sep _ _ a).exclude (hp l) (hp j) x i).1
      · subst l
        have y : x ∈ W.image Prod.snd :=
          mem_image.mpr ⟨(j,x),mem_filter.mpr ⟨hx,rfl⟩,rfl⟩
        simp only [Q,C,zoom,zoom_eval _ _ (hp j)]
        exact mul_lt_mul_of_pos_left (hS x y) (pow_pos (hp _) _)
      · exact ((sep _ _ a).exclude (hp j) (hp l) x i).2

end Obstruction

end
end EpsNets3D.TwoB
