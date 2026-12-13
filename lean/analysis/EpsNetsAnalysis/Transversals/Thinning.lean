module

public import EpsNetsAnalysis.Transversals.Compression

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

namespace Span
variable {I : Type}

def neighbors (X Y : Span I) (Z : Finset I) (i : I) : Finset I :=
  Z.filter fun j => X.Near i j ∧ Y.Near i j

/-- 接触数包括每个顶点自身，异点的无序相交对计算两次。 -/
def contacts (X Y : Span I) (Z : Finset I) : ℝ :=
  ∑ i ∈ Z, ((neighbors X Y Z i).card : ℝ)

private theorem symmetry (X : Span I) {i j : I} (h : X.Near i j) : X.Near j i :=
  ⟨h.2,h.1⟩

/-- 最小闭度贪心的线性下界。一次删去 d 点，接触数至少减少 d²，
由 (t-d)² ≥ 0 控制势能，空图和单点也不需除法。 -/
theorem free_by_contacts (X Y : Span I) (t : ℝ) (Z : Finset I) :
    ∃ D ⊆ Z, X.Free Y D ∧ 2*t*Z.card - X.contacts Y Z ≤ t^2*D.card := by
  induction Z using Finset.strongInductionOn with
  | _ Z ih =>
    by_cases nz : Z.Nonempty
    · obtain ⟨i,hi,low⟩ := exists_min_image Z (fun j => (X.neighbors Y Z j).card) nz
      let U := X.neighbors Y Z i
      let V := Z \ U
      have us : U ⊆ Z := filter_subset _ _
      have vs : V ⊆ Z := sdiff_subset
      have iu : i ∈ U := mem_filter.mpr
        ⟨hi,⟨X.valid i,X.valid i⟩,⟨Y.valid i,Y.valid i⟩⟩
      have iv : i ∉ V := by exact fun h => (mem_sdiff.mp h).2 iu
      obtain ⟨D,ds,free,h⟩ := ih V ⟨vs,fun sub => iv (sub hi)⟩
      have no (j) (hj : j ∈ D) : ¬ (X.Near i j ∧ Y.Near i j) :=
        fun a => (mem_sdiff.mp (ds hj)).2 (mem_filter.mpr ⟨vs (ds hj),a⟩)
      refine ⟨insert i D,insert_subset hi (ds.trans vs),?_,?_⟩
      · intro a ha b hb ne ab
        have ea := mem_insert.mp ha
        have eb := mem_insert.mp hb
        clear ha hb
        rcases ea with rfl|ha <;> rcases eb with rfl|hb
        · exact ne rfl
        · exact no _ hb ab
        · exact no _ ha ⟨X.symmetry ab.1,Y.symmetry ab.2⟩
        · exact free _ ha _ hb ne ab
      · have dec : X.contacts Y V + (U.card:ℝ)^2 ≤ X.contacts Y Z := by
          let f := fun j => ((X.neighbors Y Z j).card : ℝ)
          have a : X.contacts Y V ≤ ∑ j ∈ V, f j := sum_le_sum fun j _ =>
            Nat.cast_le.mpr (card_le_card (filter_subset_filter _ vs))
          have b : (U.card:ℝ)^2 ≤ ∑ j ∈ U, f j := by
            apply le_trans _ (sum_le_sum (s := U) (f := fun _ => (U.card:ℝ))
              (g := f) (fun j hj => Nat.cast_le.mpr (low j (us hj))))
            rw [sum_const,nsmul_eq_mul,sq]
          exact (add_le_add a b).trans_eq (sum_sdiff us)
        have size : (V.card:ℝ) + U.card = Z.card := by exact_mod_cast card_sdiff_add_card_eq_card us
        rw [card_insert_of_notMem (fun hi => iv (ds hi)),Nat.cast_succ]
        linarith only [h,dec,sq_nonneg (t-U.card),congrArg (fun x : ℝ => 2*t*x) size]
    · rw [not_nonempty_iff_eq_empty.mp nz]
      exact ⟨∅,Subset.rfl,by simp [Free],by simp [contacts]⟩

end Span

/-- W5 要求的两个一阶矩。分布只记录最终被选中的下标集，
因此任何额外随机参数都可在这里先按相同结果合并。 -/
def Thin (I : Type) [Fintype I] (X Y : Span I) : Prop :=
  ∃ (C : Finset I) (p : Finset I → ℝ), X.Common Y C ∧ (∀ Z, 0 ≤ p Z) ∧
    (∑ Z, p Z) = 1 ∧
    (Fintype.card I:ℝ) ≤ 5*C.card * (∑ Z, p Z * Z.card) ∧
    (∑ Z, p Z * X.contacts Y Z) ≤ 1793 * (∑ Z, p Z * Z.card)

def Thinning : Prop :=
  ∀ (I : Type) [Fintype I] (X Y : Span I), X.Generic → Y.Generic →
    (∀ i j, X.Inside i j → Y.Inside i j → i = j) →
    (∃ C, X.Common Y C ∧ 4 ≤ C.card) → Thin I X Y

theorem packing_of_thin {I : Type} [Fintype I] {X Y : Span I}
    (h : Thin I X Y) : DepthPacking X Y := by
  obtain ⟨C,p,hc,hp,norm,left,right⟩ := h
  let score := fun Z : Finset I => 2*(1793:ℝ)*Z.card - X.contacts Y Z
  obtain ⟨Z,_,hi⟩ := exists_max_image univ score (univ_nonempty)
  have avg : 1793 * (∑ V, p V * V.card) ≤ score Z := by
    have cap : (∑ V, p V * score V) ≤ score Z := by
      have b := sum_le_sum (s := univ) (fun V hV => mul_le_mul_of_nonneg_left (hi V hV) (hp V))
      rwa [← sum_mul,norm,one_mul] at b
    have eq : (∑ V, p V * score V) =
        2*1793*(∑ V, p V * V.card) - ∑ V, p V * X.contacts Y V := by
      rw [mul_sum,← sum_sub_distrib]
      apply sum_congr rfl
      intro V _
      unfold score
      ring
    linarith
  obtain ⟨D,_,free,le⟩ := X.free_by_contacts Y 1793 Z
  have upper : (∑ V, p V * V.card) ≤ (1793:ℝ) * D.card := by
    unfold score at avg
    linarith
  refine ⟨C,D,hc,free,?_⟩
  have b := left.trans (mul_le_mul_of_nonneg_left upper (by positivity))
  have r : (Fintype.card I:ℝ) ≤ 8965 * (C.card:ℝ) * D.card := by linarith only [b]
  exact_mod_cast r

theorem W1_of_thinning (h : Thinning) : W1 :=
  fun I _ X Y gx gy nc d => packing_of_thin (h I X Y gx gy nc d)

/-- 总稿第六章的条件式。所需的全部几何抽样前提为 Thinning。 -/
theorem chapter_six_of_thinning (h : Thinning) :
    (∀ A : Family, Valid A → fractional A ≤ 8965 * (packing A : ℝ) ∧
      (piercing A : ℝ) ≤ 74 * fractional A ∧ (piercing A : ℝ) ≤ 663410 * packing A) ∧
    (∀ (S : Finset Point) (w : Point → ℝ), (∀ x ∈ S, 0 ≤ w x) →
      (∑ x ∈ S, w x) = 1 → ∀ ε : ℝ, 0 < ε → ε ≤ 1 →
      ∃ U, WeakNet S w ε U ∧ (U.card : ℝ) ≤ 74/ε) :=
  chapter_six_of_W1 (W1_of_thinning h)

end
end EpsNets3D.Transversals
