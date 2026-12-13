module

public import EpsNetsAnalysis.Transversals.Rounding

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

/-- 对有限的末端事件求和，可与有放回抽样交换。 -/
theorem draws_sum {α ι : Type} (S : Finset α) (w : α → ℝ) (n : ℕ)
    (I : Finset ι) (f : ι → Finset α → ℝ) :
    draws S w n (fun T => ∑ i ∈ I, f i T) = ∑ i ∈ I, draws S w n (f i) := by
  induction n generalizing f with
  | zero => rfl
  | succ n ih =>
    simp only [draws]
    simp_rw [show ∀ x, draws S w n (fun T => ∑ i ∈ I, f i (insert x T)) =
      ∑ i ∈ I, draws S w n (fun T => f i (insert x T)) from
      fun x => ih (fun i T => f i (insert x T)),mul_sum]
    rw [sum_comm]

theorem draws_mono {α : Type} {P S : Finset α} (ps : P ⊆ S) {w : α → ℝ}
    (hw : ∀ x ∈ S, 0 ≤ w x) (n : ℕ) {F G : Finset α → ℝ}
    (hn : ∀ T, 0 ≤ G T) (h : ∀ T ⊆ P, F T ≤ G T) :
    draws P w n F ≤ draws S w n G := by
  induction n generalizing F G with
  | zero => exact h _ (empty_subset _)
  | succ n ih =>
    rw [draws,draws]
    apply le_trans _ (sum_le_sum_of_subset_of_nonneg ps (fun x hx _ =>
      mul_nonneg (hw x hx) (draws_nonneg S w hw n _ (fun T => hn (insert x T)))))
    exact sum_le_sum fun x hx => mul_le_mul_of_nonneg_left
      (ih (fun T => hn (insert x T)) (fun T ht => h _ (insert_subset hx ht))) (hw x (ps hx))

/-- 四次独立抽样所得闭包围盒的分布。 -/
def quad (S : Finset Point) (w : Point → ℝ) (Q : Set Point) : ℝ :=
  draws S w 4 (fun T => if box T = Q then 1 else 0)

def candidates (S : Finset Point) (w : Point → ℝ) (t : ℝ) : Family :=
  (S.powerset.image box).filter fun Q => t ≤ mass S w Q

theorem quad_nonneg {S : Finset Point} {w : Point → ℝ}
    (hw : ∀ x ∈ S, 0 ≤ w x) (Q : Set Point) : 0 ≤ quad S w Q :=
  draws_nonneg S w hw 4 _ (fun T => by split <;> norm_num)

theorem candidates_valid (S : Finset Point) (w : Point → ℝ) {t : ℝ} (ht : 0 < t) :
    Valid (candidates S w t) := by
  intro Q hQ
  obtain ⟨hq,h⟩ := mem_filter.mp hQ
  obtain ⟨T,hT,rfl⟩ := mem_image.mp hq
  refine ⟨box_rect T,?_⟩
  by_contra hh
  have e : S.filter (· ∈ box T) = ∅ := filter_eq_empty_iff.mpr fun x _ hx => hh ⟨x,hx⟩
  rw [mass,e,sum_empty] at h
  exact ht.not_ge h

/-- 在任一重矩形内直接使用未归一化的权重，自动计入四次抽样都落入该矩形的概率。 -/
theorem inside_mass {S : Finset Point} {w : Point → ℝ} {R : Set Point}
    (hw : ∀ x ∈ S, 0 ≤ w x) (hr : AxisRect R) {t : ℝ} (ht : 0 < t) (hm : t ≤ mass S w R) :
    (mass S w R - t)^4 ≤ ∑ Q ∈ (candidates S w t).filter (· ⊆ R), quad S w Q := by
  let P := S.filter (· ∈ R)
  have sub : P ⊆ S := filter_subset _ _
  let G := fun T : Finset Point =>
    if t ≤ ∑ x ∈ P.filter (hull axes T), w x then (1:ℝ) else 0
  have z := trim_lower axes P w t G ht (fun x hx => hw x (sub hx)) hm
    (fun T => by unfold G; split <;> norm_num) (fun T h => by simp [G,h])
  unfold quad
  rw [← draws_sum S w 4 _ (fun Q T => if box T = Q then 1 else 0)]
  apply z.trans
  refine draws_mono sub hw 4 (fun T => sum_nonneg fun i _ => by split <;> norm_num) ?_
  intro T u
  simp only [sum_ite_eq]
  unfold G
  split
  · rename_i h
    have le : t ≤ mass S w (box T) := by
      apply h.trans
      apply sum_le_sum_of_subset_of_nonneg _ (fun x hx _ => hw _ (mem_filter.mp hx).1)
      intro x hx
      exact mem_filter.mpr ⟨sub (mem_filter.mp hx).1,(mem_filter.mp hx).2⟩
    have mem : box T ∈ candidates S w t := mem_filter.mpr
      ⟨mem_image.mpr ⟨T,mem_powerset.mpr (u.trans sub),rfl⟩,le⟩
    have br := hr T (fun _ h => (mem_filter.mp (u h)).2)
    simp [mem,br]
  · split <;> norm_num

def groups (B : Family) (s : ℕ) := (B.powersetCard s).filter Packed

def potential (B : Family) (a : Set Point → ℝ) (s : ℕ) :=
  ∑ K ∈ groups B s, ∏ Q ∈ K, a Q

/-- 每个大矩形选一个小盒。互不相交保证无序小盒族仍能恢复每个选择，故无需损失阶乘。 -/
theorem potential_lower {B C : Family} {a : Set Point → ℝ} (ha : ∀ Q, 0 ≤ a Q)
    (vb : Valid B) (pc : Packed C) {d : ℝ} (hd : 0 ≤ d)
    (localBound : ∀ R ∈ C, d ≤ ∑ Q ∈ B.filter (· ⊆ R), a Q) :
    d^C.card ≤ potential B a C.card := by
  let pool := fun i : ↥C => B.filter (· ⊆ i.val)
  let choices := Fintype.piFinset pool
  let group := fun f : ↥C → Set Point => univ.image f
  have mem {f : ↥C → Set Point} (hf : f ∈ choices) (i : ↥C) :
      f i ∈ B ∧ f i ⊆ i.val := mem_filter.mp (Fintype.mem_piFinset.mp hf i)
  have unique {f g : ↥C → Set Point} (hf : f ∈ choices) (hg : g ∈ choices) (i j : ↥C)
      (e : f i = g j) : i = j := by
    obtain ⟨x,hx⟩ := (vb (f i) (mem hf i).1).2
    apply Subtype.ext
    by_contra ne
    exact Set.disjoint_left.mp (pc _ i.property _ j.property ne) ((mem hf i).2 hx)
      ((mem hg j).2 (e ▸ hx))
  have inj {f : ↥C → Set Point} (hf : f ∈ choices) : Function.Injective f :=
    fun i j => unique hf hf i j
  have enc : Set.InjOn group (↑choices) := by
    intro f hf g hg e
    funext i
    have m : f i ∈ group g := e ▸ (show f i ∈ group f from mem_image_of_mem _ (mem_univ i))
    obtain ⟨j,_,ej⟩ := mem_image.mp m
    have eq := unique hf hg i j ej.symm
    exact eq.symm ▸ ej.symm
  have good : choices.image group ⊆ groups B C.card := by
    intro K hk
    obtain ⟨f,hf,rfl⟩ := mem_image.mp hk
    refine mem_filter.mpr ⟨mem_powersetCard.mpr ⟨?_,?_⟩,?_⟩
    · intro Q hq
      obtain ⟨i,_,rfl⟩ := mem_image.mp hq
      exact (mem hf i).1
    · unfold group
      rw [card_image_of_injective _ (inj hf),card_univ,Fintype.card_coe]
    · intro R hR Q hQ ne
      obtain ⟨i,_,rfl⟩ := mem_image.mp hR
      obtain ⟨j,_,rfl⟩ := mem_image.mp hQ
      have dij := pc _ i.property _ j.property (fun h => ne (congrArg f (Subtype.ext h)))
      exact Disjoint.mono (mem hf i).2 (mem hf j).2 dij
  calc
    d^C.card = ∏ _i : ↥C, d := by simp
    _ ≤ ∏ i : ↥C, ∑ Q ∈ pool i, a Q :=
      prod_le_prod₀ (fun _ _ => hd) (fun i _ => localBound i.val i.property)
    _ = ∑ f ∈ choices, ∏ i, a (f i) := prod_univ_sum pool (fun _ Q => a Q)
    _ ≤ potential B a C.card := by
      apply sum_le_sum_of_injOn group enc good
      · intro f hf
        unfold group
        rw [prod_image (inj hf).injOn]
      · exact fun K _ _ => prod_nonneg fun Q _ => ha Q

theorem residual_valid {A : Family} (ha : Valid A) (U : Finset Point) :
    Valid (residual A U) := fun _ hR => ha _ (mem_filter.mp hR).1

theorem groups_mono {A B : Family} (h : A ⊆ B) (s : ℕ) :
    groups A s ⊆ groups B s :=
  filter_subset_filter _ (powersetCard_mono h)

theorem subbox_lower {S U : Finset Point} {w : Point → ℝ} {t a : ℝ}
    (hw : ∀ y ∈ S, 0 ≤ w y) (ht : 0 < t) (h : t ≤ a)
    {C : Family} (pc : Packed C)
    (miss : ∀ R ∈ C, AxisRect R ∧ a ≤ mass S w R ∧ ¬ ∃ x ∈ U, x ∈ R) :
    ((a-t)^4)^C.card ≤ potential (residual (candidates S w t) U) (quad S w) C.card := by
  apply potential_lower (quad_nonneg hw) (residual_valid (candidates_valid S w ht) U)
    pc (by positivity)
  intro R hr
  obtain ⟨vr,large,avoid⟩ := miss R hr
  refine (pow_le_pow_left₀ (sub_nonneg.mpr h) (show a-t ≤ mass S w R - t by linarith) 4).trans ?_
  apply (inside_mass hw vr ht (h.trans large)).trans
  apply sum_le_sum_of_subset_of_nonneg _ (fun i _ _ => quad_nonneg hw i)
  intro Q hQ
  obtain ⟨inB,qr⟩ := mem_filter.mp hQ
  refine mem_filter.mpr ⟨mem_filter.mpr ⟨inB,?_⟩,qr⟩
  rintro ⟨x,hx,h⟩
  exact avoid ⟨x,hx,qr h⟩

end
end EpsNets3D.Transversals
