module

public import EpsNetsAnalysis.TwoB.Freeze
public import EpsNetsAnalysis.TwoB.Growth

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


def Realizable (r n M : ℕ) : Prop :=
  ∀ (J : Type) [Fintype J], Fintype.card J = n+1 →
  ∀ (L : J → ℝ) (l κ ε G : ℝ), Spaced L l → Accuracy l κ ε G →
    ∃ D : Layout J, Counts D r M ∧ PortBound r (n+1) (Fintype.card D.Port) ∧ Nonempty (Chart D L κ ε G)

theorem inner_exists {r n M : ℕ} (ih : Realizable (r+1) n M)
    {J : Type} [Fintype J] (hc : Fintype.card J = n+1+1)
    {L : J → ℝ} {l κ ε G : ℝ} (h : Spaced L l) (H : Accuracy l κ ε G) :
    ∃ I : Inner r M L l κ ε G, PortBound (r+1) (n+1) (Fintype.card I.A.Port) := by
  obtain ⟨z,top⟩ := h.top
  let B := {j : J // j ≠ z}
  have hc' : Fintype.card B = n+1 := by
    change Fintype.card {j : J // ¬j = z} = n+1
    rw [Fintype.card_subtype_compl (fun i => i = z)]
    simp [hc]
  have ne : (univ : Finset B).Nonempty := card_pos.mp (by simp [hc'])
  obtain ⟨w,_,hw⟩ := exists_max_image univ (fun j : B => L j.1) ne
  let α := L w.1
  have alo : l ≤ α := h.lo _
  have ap := H.lp.trans_le alo
  have au : α ≤ 1/100 := by
    have hi := h.hi w.val
    unfold α
    rcases h.apart _ _ w.property with g|g <;> linarith
  have sp : Spaced (fun j : B => L j.1 / α) (l/α) := by
    refine ⟨div_pos H.lp ap, fun i => div_le_div_of_nonneg_right (h.lo _) ap.le,
      fun i => (div_le_one ap).mpr (hw i (mem_univ _)), ⟨w,div_self ap.ne'⟩, ?_⟩
    intro i j ne
    simp only [← mul_div_assoc,div_le_div_iff_of_pos_right ap]
    exact h.apart i.val j.val (fun eq => ne (Subtype.ext eq))
  have ok : Accuracy (l/α) (κ*α) (ε/100) G := by
    have ll : l ≤ l / α := (le_div_iff₀ ap).mpr (by nlinarith [H.lp])
    refine ⟨div_pos H.lp ap,(div_le_one ap).mpr alo,mul_pos H.kp ap,
      ?_,by have := H.ep; positivity,by linarith [H.eu,H.ep],H.big,?_⟩
    · nlinarith [H.ku,H.kp]
    · rw [show κ * α * (l / α) = κ*l by field_simp]
      exact H.far
  obtain ⟨A,ha,pa,⟨T⟩⟩ := ih B hc' _ _ _ _ _ sp ok
  exact ⟨⟨h,H,z,top,α,ap,au,⟨w⟩,G,le_rfl,A,ha,T⟩,pa⟩

/-- 行数、共度、整张三次迹表用同一次双重归纳得到。 -/
theorem recursive_cubics (r n : ℕ) {M : ℕ} (hM : 0 < M) : Realizable r n M := by
  induction r generalizing n with
  | zero =>
    intro J _ _ L l κ ε G h H
    exact ⟨root J 0,root_counts hM (.inl rfl),by
      change PortBound _ _ (Fintype.card Bool)
      rw [Fintype.card_bool]
      exact PortBound.root _ _ (by omega),build_root h H (.inl rfl)⟩
  | succ r ih =>
    induction n with
    | zero =>
      intro J _ hc L l κ ε G h H
      exact ⟨root J (r+1),root_counts hM (.inr hc),by
        change PortBound _ _ (Fintype.card Bool)
        rw [Fintype.card_bool]
        exact PortBound.root _ _ (by omega),build_root h H (.inr hc)⟩
    | succ n inner =>
      intro J _ hc L l κ ε G h H
      obtain ⟨I,pa⟩ := inner_exists inner hc h H
      obtain ⟨S⟩ := scales_exist I hM
      have cnt : Fintype.card I.A.Port = Fintype.card I.A.Port - 1 + 1 := by
        have := I.counts.two
        omega
      obtain ⟨O,ho,po,⟨W⟩⟩ := ih _ I.A.Port cnt _ _ _ _ _ S.law S.o
      let T : Merge S := ⟨O,ho,W⟩
      refine ⟨T.result,T.counts,?_,⟨T.chart⟩⟩
      change PortBound _ _ (Fintype.card (O.Port × I.A.Port))
      rw [Fintype.card_prod]
      rw [← cnt] at po
      exact pa.next po (by omega)

theorem schedule_exists (n : ℕ) :
    ∃ (L : Fin (n+1) → ℝ) (l κ ε G : ℝ), Spaced L l ∧ Accuracy l κ ε G := by
  let b : ℝ := 100^n
  have bp : 0 < b := by unfold b; positivity
  let L (i : Fin (n+1)) := (100:ℝ)^i.val / b
  have hi (i : Fin (n+1)) : L i ≤ 1 := by
    apply (div_le_one bp).mpr
    exact pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 100) (Nat.le_of_lt_succ i.isLt)
  have step (i j : Fin (n+1)) (e : i < j) : 100 * L i ≤ L j := by
    unfold L
    rw [← mul_div_assoc, mul_comm (100:ℝ), ← pow_succ]
    exact div_le_div_of_nonneg_right
      (pow_le_pow_right₀ (by norm_num) (show i.val + 1 ≤ j.val from e)) bp.le
  have h : Spaced L (1/b) := by
    refine ⟨by positivity, ?_, hi, ⟨Fin.last n, div_self bp.ne'⟩, ?_⟩
    · intro i
      exact div_le_div_of_nonneg_right (one_le_pow₀ (by norm_num)) bp.le
    · intro i j ne
      exact (lt_or_gt_of_ne ne).imp (step i j) (step j i)
  let k := (1/b) / 1000
  have kp : 0 < k := by unfold k; positivity
  obtain ⟨G,hG,hf,_⟩ := choose_large (mul_pos kp h.pos) (show (0:ℝ)<1 by norm_num) 1
  exact ⟨L,_,k,k,G,h,⟨h.pos,h.le_one,kp,le_rfl,kp,le_rfl,hG,hf⟩⟩

end
end EpsNets3D.TwoB
