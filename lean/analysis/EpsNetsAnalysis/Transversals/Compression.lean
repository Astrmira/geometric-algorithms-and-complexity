module

public import EpsNetsAnalysis.Transversals.GeneralPosition

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

variable {A : Family} {I : Type}

def trace (S : Finset Point) (R : Set Point) := S.filter (· ∈ R)

theorem marks (A : Family) :
    ∃ S : Finset Point, ∀ R ∈ A, ∀ Q ∈ A, ¬ Disjoint R Q →
      ∃ x ∈ S, x ∈ R ∧ x ∈ Q := by
  have pick : ∀ z : Set Point × Set Point, ∃ x : Point,
      ¬ Disjoint z.1 z.2 → x ∈ z.1 ∧ x ∈ z.2 := by
    intro z
    by_cases e : Disjoint z.1 z.2
    · exact ⟨0,fun ne => (ne e).elim⟩
    obtain ⟨x,hx,h⟩ := Set.not_disjoint_iff.mp e
    exact ⟨x,fun _ => ⟨hx,h⟩⟩
  choose f hf using pick
  exact ⟨(A ×ˢ A).image f,fun R hr Q hq e =>
    ⟨f (R,Q),mem_image_of_mem _ (mem_product.mpr ⟨hr,hq⟩),hf (R,Q) e⟩⟩

theorem choose_minimal (S : Finset Point) (A : Family) :
    ∃ f : ↥A → ↥A, (∀ R, trace S (f R) ⊆ trace S R) ∧
      ∀ R Q, trace S (f R) ⊆ trace S (f Q) → trace S (f R) = trace S (f Q) := by
  have e (R : ↥A) : ∃ T : ↥A, trace S T ⊆ trace S R ∧
      ∀ Q : ↥A, trace S Q ⊆ trace S R → (trace S T).card ≤ (trace S Q).card := by
    let U := univ.filter fun T : ↥A => trace S T ⊆ trace S R
    obtain ⟨T,ht,m⟩ := exists_min_image U (fun T => (trace S T).card)
      ⟨R,mem_filter.mpr ⟨mem_univ _,Subset.refl _⟩⟩
    exact ⟨T,(mem_filter.mp ht).2,fun Q h => m Q (mem_filter.mpr ⟨mem_univ _,h⟩)⟩
  choose f h g using e
  exact ⟨f,h,fun R Q sub => eq_of_subset_of_card_le sub (g Q _ (sub.trans (h Q)))⟩

private theorem endpoints (T : I → Finset Point) (ne : ∀ i, (T i).Nonempty)
    (f : Point → ℝ) :
    ∃ X : Span I, ∀ i, (∀ x ∈ T i, X.lo i ≤ f x ∧ f x ≤ X.hi i) ∧
      (∃ x ∈ T i, f x = X.lo i) ∧ (∃ x ∈ T i, f x = X.hi i) := by
  choose a ha low using fun i => exists_min_image (T i) f (ne i)
  choose b hb high using fun i => exists_max_image (T i) f (ne i)
  exact ⟨⟨fun i => f (a i),fun i => f (b i),fun i => low i _ (hb i)⟩,
    fun i => ⟨fun x hx => ⟨low i x hx,high i x hx⟩,⟨a i,ha i,rfl⟩,⟨b i,hb i,rfl⟩⟩⟩

/-- 对每个带编号的输入，选一个极小子矩形。同一原件的所有副本都作相同选择。
打包转回极小成员，共同点转回原件，两个方向分别保留所需的不等式。 -/
theorem compress (va : Valid A) (orig : I → ↥A) :
    ∃ X Y : Span I,
      (∀ i j, X.Inside i j → Y.Inside i j → X.Inside j i) ∧
      (∀ i j, orig i = orig j → X.Near i j ∧ Y.Near i j) ∧
      (∀ C, X.Common Y C → ∃ x : Point, ∀ i ∈ C, x ∈ (orig i).val) ∧
      (∀ D, X.Free Y D → D.card ≤ packing A) := by
  obtain ⟨S,mark⟩ := marks A
  obtain ⟨f,sub,minimal⟩ := choose_minimal S A
  let F := fun i => (f (orig i)).val
  let T := fun i => trace S (F i)
  have fa (i) : F i ∈ A := (f (orig i)).property
  have ne (i) : (T i).Nonempty := by
    obtain ⟨z,hz⟩ := (va (F i) (fa i)).2
    obtain ⟨x,xs,xr,_⟩ := mark _ (fa i) _ (fa i) (fun h => Set.disjoint_left.mp h hz hz)
    exact ⟨x,mem_filter.mpr ⟨xs,xr⟩⟩
  obtain ⟨X,ex⟩ := endpoints T ne Prod.fst
  obtain ⟨Y,ey⟩ := endpoints T ne Prod.snd
  have inBox (i) (x : Point) (a : X.lo i ≤ x.1) (b : x.1 ≤ X.hi i)
      (c : Y.lo i ≤ x.2) (d : x.2 ≤ Y.hi i) : x ∈ box (T i) := by
    obtain ⟨_,⟨u,hu,eu⟩,⟨v,hv,ev⟩⟩ := ex i
    obtain ⟨_,⟨w,hw,ew⟩,⟨z,hz,ez⟩⟩ := ey i
    exact mem_box.mpr ⟨⟨v,hv,b.trans_eq ev.symm⟩,⟨u,hu,eu.trans_le a⟩,
      ⟨z,hz,d.trans_eq ez.symm⟩,⟨w,hw,ew.trans_le c⟩⟩
  have edge (i j) (over : ¬ Disjoint (F i) (F j)) : X.Near i j ∧ Y.Near i j := by
    obtain ⟨x,xs,xi,xj⟩ := mark _ (fa i) _ (fa j) over
    have ti : x ∈ T i := mem_filter.mpr ⟨xs,xi⟩
    have tj : x ∈ T j := mem_filter.mpr ⟨xs,xj⟩
    exact ⟨⟨((ex i).1 _ ti).1.trans ((ex j).1 _ tj).2,
      ((ex j).1 _ tj).1.trans ((ex i).1 _ ti).2⟩,
      ⟨((ey i).1 _ ti).1.trans ((ey j).1 _ tj).2,
      ((ey j).1 _ tj).1.trans ((ey i).1 _ ti).2⟩⟩
  have same (i j) (e : F i = F j) : X.Near i j ∧ Y.Near i j := by
    obtain ⟨z,hz⟩ := (va (F i) (fa i)).2
    exact edge _ _ (fun h => Set.disjoint_left.mp h hz (e ▸ hz))
  refine ⟨X,Y,?_,fun i j e => same i j (by unfold F; rw [e]),?_,?_⟩
  · intro i j a b
    have tsub : T i ⊆ T j := by
      intro x hx
      obtain ⟨xl,xr⟩ := (ex i).1 x hx
      obtain ⟨yl,yr⟩ := (ey i).1 x hx
      have hb := inBox j x (a.1.trans xl) (xr.trans a.2) (b.1.trans yl) (yr.trans b.2)
      have mem := (va _ (fa j)).1 (T j) (fun _ h => (mem_filter.mp h).2) hb
      exact mem_filter.mpr ⟨(mem_filter.mp hx).1,mem⟩
    have e : T i = T j := minimal _ _ tsub
    obtain ⟨_,⟨u,hu,eu⟩,⟨v,hv,ev⟩⟩ := ex j
    rw [← e] at hu hv
    exact ⟨((ex i).1 u hu).1.trans_eq eu,ev.symm.trans_le ((ex i).1 v hv).2⟩
  · intro C hc
    obtain ⟨x,mx⟩ := X.common_coord (fun i hi j hj => (hc i hi j hj).1)
    obtain ⟨y,my⟩ := Y.common_coord (fun i hi j hj => (hc i hi j hj).2)
    refine ⟨(x,y),fun i hi => (va _ (orig i).property).1 (T i) ?_
      (inBox i (x,y) (mx i hi).1 (mx i hi).2 (my i hi).1 (my i hi).2)⟩
    exact fun _ h => (mem_filter.mp (sub (orig i) h)).2
  · intro D hd
    have inj : Set.InjOn F ↑D := by
      intro i hi j hj e
      exact of_not_not fun ne => hd i hi j hj ne (same _ _ e)
    have pack : Packed (D.image F) := by
      intro Q hQ R hR neq
      obtain ⟨i,hi,rfl⟩ := mem_image.mp hQ
      obtain ⟨j,hj,rfl⟩ := mem_image.mp hR
      exact of_not_not fun cross => hd i hi j hj (fun e => neq (congrArg F e)) (edge i j cross)
    have subA : D.image F ⊆ A := image_subset_iff.mpr (fun i _ => fa i)
    rw [← card_image_of_injOn inj]
    exact le_sup (f := card) (mem_filter.mpr ⟨mem_powerset.mpr subA,pack⟩)

/-- 乘四以满足 W1 的最小深度要求，令每份副本仍保留原矩形编号。 -/
abbrev Copies (A : Family) (d : Set Point → ℕ) := (R : ↥A) × Fin (4*d R.val)

theorem copy_sum (A : Family) (d : Set Point → ℕ) (g : Set Point → ℝ) :
    ∑ i : Copies A d, g i.1.val = 4 * ∑ R ∈ A, (d R:ℝ)*g R := by
  rw [Fintype.sum_sigma,mul_sum]
  conv_rhs => rw [← sum_attach A,← univ_eq_attach]
  refine sum_congr rfl fun R _ => ?_
  change (∑ _ : Fin (4*d R.val), g R.val) = _
  rw [sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul]
  push_cast
  ring

theorem depth_of_W1 (hw : W1) : DepthBound := by
  intro A va d
  by_cases pos : ∃ R ∈ A, 0 < d R
  · obtain ⟨R,hR,hr⟩ := pos
    let orig : Copies A d → ↥A := fun i => i.1
    obtain ⟨X,Y,minimal,same,cliques,free⟩ := compress va orig
    let four := fun j : Fin 4 => (⟨⟨R,hR⟩,⟨j.val,by
      change j.val < 4*d R
      omega⟩⟩ : Copies A d)
    have inj : Function.Injective four := by
      intro i j e
      exact Fin.ext (congrArg (fun v : Copies A d => v.2.val) e)
    have thick : ∃ C, X.Common Y C ∧ 4 ≤ C.card := by
      refine ⟨univ.image four,?_,by rw [card_image_of_injective _ inj,card_univ,Fintype.card_fin]⟩
      intro i hi j hj
      obtain ⟨u,_,rfl⟩ := mem_image.mp hi
      obtain ⟨v,_,rfl⟩ := mem_image.mp hj
      exact same _ _ rfl
    obtain ⟨C,D,hc,hd,le⟩ := general_position hw X Y minimal thick
    obtain ⟨x,hx⟩ := cliques C hc
    refine ⟨x,?_⟩
    have cnt : (Fintype.card (Copies A d) : ℝ) = 4 * ∑ Q ∈ A, (d Q:ℝ) := by
      simpa using copy_sum A d (fun _ => 1)
    let g := fun Q : Set Point => if x ∈ Q then (1:ℝ) else 0
    have lc : (C.card : ℝ) ≤ 4 * ∑ Q ∈ A, if x ∈ Q then (d Q:ℝ) else 0 := by
      have t : (C.card:ℝ) ≤ ∑ i : Copies A d, g i.1.val := by
        apply le_trans _ (sum_le_sum_of_subset_of_nonneg (subset_univ C)
          (fun _ _ _ => by unfold g; split <;> norm_num))
        have ee : (∑ i ∈ C, g i.1.val) = ∑ _ ∈ C, (1:ℝ) :=
          sum_congr rfl fun i hi => ite_eq_left (hx i hi)
        simp [ee]
      rw [copy_sum] at t
      simpa only [g,mul_ite,mul_one,mul_zero] using t
    have dl : (D.card:ℝ) ≤ (packing A:ℝ) := by exact_mod_cast free D hd
    have n : (Fintype.card (Copies A d):ℝ) ≤ 8965*(C.card:ℝ)*D.card := by exact_mod_cast le
    have e := n.trans (mul_le_mul (mul_le_mul_of_nonneg_left lc (by norm_num : (0:ℝ) ≤ 8965))
      dl (Nat.cast_nonneg _) (by positivity))
    rw [cnt] at e
    push_cast
    linarith only [e]
  · push Not at pos
    refine ⟨0,?_⟩
    rw [sum_eq_zero (fun R hR => Nat.cast_eq_zero.mpr (Nat.eq_zero_of_le_zero (pos R hR)))]
    exact mul_nonneg (Nat.cast_nonneg _) (sum_nonneg fun _ _ => by split <;> positivity)

/-- 由一般位置的 W1 同时推出分数、整数刺穿和加权弱网的三个常数。 -/
theorem chapter_six_of_W1 (hw : W1) :
    (∀ A : Family, Valid A → fractional A ≤ 8965 * (packing A : ℝ) ∧
      (piercing A : ℝ) ≤ 74 * fractional A ∧ (piercing A : ℝ) ≤ 663410 * packing A) ∧
    (∀ (S : Finset Point) (w : Point → ℝ), (∀ x ∈ S, 0 ≤ w x) →
      (∑ x ∈ S, w x) = 1 → ∀ ε : ℝ, 0 < ε → ε ≤ 1 →
      ∃ U, WeakNet S w ε U ∧ (U.card : ℝ) ≤ 74/ε) :=
  ⟨fun _ => costs_of_depth (depth_of_W1 hw),
   fun S w hw' hm _ he _ => weak_upper_of_depth (depth_of_W1 hw) S w hw' hm he⟩

end
end EpsNets3D.Transversals
