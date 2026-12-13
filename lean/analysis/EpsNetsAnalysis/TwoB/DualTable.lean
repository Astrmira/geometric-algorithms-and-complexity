module

public import EpsNetsAnalysis.TwoB.Transpose
public import EpsNetsAnalysis.TwoB.Copies
public import EpsNetsAnalysis.DualEllipses

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


variable {lo hi ε : ℝ} {J : Type} {D : Layout J} {r m : ℕ} {L : J → ℝ} {l κ η G : ℝ}

theorem Counts.col_inj (c : Counts D r m) (hr : 2 ≤ r)
    {k : ℕ} {V : Type} (F : Fin k × D.Item → V)
    (test : V → Fin k × D.Row → Prop) (rel : ∀ a b x i, test (F (b,i)) (a,x) ↔ a = b ∧ D.hit x i) :
    Function.Injective F := by
  rintro ⟨a,i⟩ ⟨b,j⟩ e
  have incl (x : D.Row) (g : D.hit x i) : a = b ∧ D.hit x j := by
    have p1 := (rel a a x i).mpr ⟨rfl,g⟩
    rw [e] at p1
    exact (rel _ _ _ _).mp p1
  obtain ⟨x,hx⟩ := c.col_exists (by omega) i
  exact Prod.ext (incl x hx).1 (c.col_unique hr (fun y g => (incl y g).2))


theorem Chart.replicatePoly (T : Chart D L κ η G)
    (h : Spaced L l) (H : Accuracy l κ η G) (c : Counts D r m) (hr : 2 ≤ r) (k : ℕ) :
    ∃ (P : Fin k × D.Row → ℝ × ℝ) (F : Fin k × D.Item → CubicPoly),
      Function.Injective P ∧ Function.Injective F ∧
      (∀ i, (F i).c3 < 0) ∧
      ∀ a b x i, (P (a,x)).2 < (F (b,i)).eval (P (a,x)).1 ↔ a = b ∧ D.hit x i := by
  obtain ⟨Q,inj,hx,ok⟩ := T.polys
  let p := adjust ∘ Q
  let f := fun i => lower ((T.v i).poly κ)
  have pos (x : D.Row) : 0 < (p x).1 := by
    change 0 < (Q x).1
    rw [hx]
    exact (T.hx _).1
  have left (i : D.Item) : (f i).c0 < 0 := by
    have ht := (T.ht (D.home i)).1
    have a := ((T.close i).bounds H ht (h.lo _) (h.hi _)).2.1
    have b : 0 < (T.v i).b := lt_of_lt_of_le (by have := H.lp; positivity) a
    exact mul_neg_of_neg_of_pos (neg_lt_zero.mpr H.kp) (pow_pos b 2)
  have right (i : D.Item) : (f i).c3 < 0 := by
    change -(T.v i).c - 1 < 0
    linarith [(T.close i).c0]
  obtain ⟨t,tp,sep⟩ := Isolation.sizes pos left right k
  let P (q : Fin k × D.Row) := zoom (t q.1) (p q.2)
  let F (q : Fin k × D.Item) := zoomC (t q.1) (f q.2)
  have rel (a b : Fin k) (x : D.Row) (i : D.Item) :
      (P (a,x)).2 < (F (b,i)).eval (P (a,x)).1 ↔ a = b ∧ D.hit x i := by
    apply (Isolation.compare tp sep a b x i).trans
    simp only [p,adjust,Function.comp_apply,f,lower_eval,sub_lt_sub_iff_right,(ok x i).1]
  exact ⟨P,F,Isolation.inj (adjust_injective.comp inj) tp sep,
    c.col_inj hr F (fun C x => (P x).2 < C.eval (P x).1) rel,
    fun i => div_neg_of_neg_of_pos (right _) (tp _),rel⟩

/-- 只用所有行上的严格比较，完成整表多份隔离并保留真实列的互异性。 -/
theorem Chart.replicate (T : Chart D L κ η G)
    (h : Spaced L l) (H : Accuracy l κ η G) (c : Counts D r m) (hr : 2 ≤ r)
    (hl : 0 < lo) (hh : lo < hi) (k : ℕ) :
    ∃ (P : Fin k × D.Row → ℝ × ℝ) (F : Fin k × D.Item → Bucket lo hi),
      Function.Injective P ∧ Function.Injective F ∧
      ∀ a b x i, inside (F (b,i)) (P (a,x)) ↔ a = b ∧ D.hit x i := by
  obtain ⟨Q,C,inj,_,_,e⟩ := T.replicatePoly h H c hr k
  obtain ⟨P,F,ip,iff⟩ := table_to_bucket hl hh Q inj C
  have rel (a b : Fin k) (x : D.Row) (i : D.Item) :
      inside (F (b,i)) (P (a,x)) ↔ a = b ∧ D.hit x i := (iff _ _).trans (e _ _ _ _)
  exact ⟨P,F,ip,c.col_inj hr F (fun E p => inside E (P p)) rel,rel⟩

/-- 给定 k 份相互隔离的表，在同一份小选集上使用半抽样的结论。 -/
theorem dual_transfer {s k : ℕ} (hk : 0 < k) (R : Finset D.Item) (ne : R.Nonempty)
    (hard : ∀ S ⊆ R, 100000*S.card ≤ Fintype.card D.Item →
        ∃ x : Full D s, Disjoint (transpose D s x) S ∧ s ≤ 4*(transpose D s x ∩ R).card)
    (P : Fin k × D.Row → ℝ × ℝ) (F : Fin k × D.Item → Bucket lo hi) (inj : Function.Injective F)
    (e : ∀ a b x i, inside (F (b,i)) (P (a,x)) ↔ a = b ∧ D.hit x i)
    (hp : 0 < ε) (lim : ε*(k*Fintype.card D.Item : ℕ) < s/4) :
    ∃ A : Finset (Bucket lo hi), A.Nonempty ∧
      ∀ N, DualNetStrict inside ε A N → k * Fintype.card D.Item < 100000 * N.card := by
  let _ : Nonempty (Fin k) := ⟨⟨0,hk⟩⟩
  let Z := (univ : Finset (Fin k)) ×ˢ R
  let A := Z.image F
  have c : A.card ≤ k * Fintype.card D.Item := by
    unfold A Z
    rw [card_image_of_injective _ inj,card_product,card_univ,Fintype.card_fin]
    exact Nat.mul_le_mul_left _ (card_le_univ _)
  refine ⟨A,(univ_nonempty.product ne).image _,fun N net => ?_⟩
  obtain ⟨S,sub,rfl⟩ := subset_image_iff.mp net.1
  rw [card_image_of_injective _ inj]
  by_contra! sm
  obtain ⟨j,b⟩ := Obstruction.thin_fiber hk S sm
  let W := S.filter fun p => p.1 = j
  have u : W.image Prod.snd ⊆ R := by
    intro y hy
    obtain ⟨p,hp',rfl⟩ := mem_image.mp hy
    exact (mem_product.mp (sub (mem_filter.mp hp').1)).2
  obtain ⟨x,d,g⟩ := hard _ u ((Nat.mul_le_mul_left _ card_image_le).trans b)
  let B := transpose D s x ∩ R
  let G := fun i => F (j,i)
  let Jp := fun E : Bucket lo hi => inside E (P (j,x.val))
  have ig : Function.Injective G := fun _ _ eq => congrArg Prod.snd (inj eq)
  have t : B.image G ⊆ A.filter Jp := by
    intro E hE
    obtain ⟨i,hi,rfl⟩ := mem_image.mp hE
    obtain ⟨r,r'⟩ := mem_inter.mp hi
    refine mem_filter.mpr ⟨mem_image.mpr ⟨(j,i),mem_product.mpr ⟨mem_univ _,r'⟩,rfl⟩,
      (e _ _ _ _).mpr ⟨rfl,(in_row _ _).mp r⟩⟩
  have cnt := card_le_card t
  rw [card_image_of_injective _ ig] at cnt
  have hcnt : (s:ℝ) ≤ 4*(A.filter Jp).card := by exact_mod_cast (g.trans (Nat.mul_le_mul_left 4 cnt))
  have c' : (A.card:ℝ) ≤ (k*Fintype.card D.Item : ℕ) := by exact_mod_cast c
  have heavy : ε*A.card < ((A.filter Jp).card:ℝ) := by
    linarith only [mul_le_mul_of_nonneg_left c' hp.le,lim,hcnt]
  obtain ⟨y,hy,fy⟩ := net.2 _ heavy
  obtain ⟨⟨a,i⟩,hi,rfl⟩ := mem_image.mp hy
  obtain ⟨rfl,hit⟩ := (e j a x.val i).mp fy
  exact disjoint_left.mp d ((in_row _ _).mpr hit)
    (mem_image.mpr ⟨(_,i),mem_filter.mpr ⟨hi,rfl⟩,rfl⟩)

end
end EpsNets3D.TwoB
