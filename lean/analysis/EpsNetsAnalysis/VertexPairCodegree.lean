module

public import EpsNetsAnalysis.AxisEllipsesGeneral

@[expose] public section
namespace EpsNets3D
noncomputable section
open Finset
open scoped Classical BigOperators

/-- 点对共度控制包含一个二点子集的标签数。抽取两两至多共一点的子族并保留显式比例。 -/
theorem vertex_pair_codegree_extract {α ρ : Type} [DecidableEq α] (F : Finset ρ) (T : ρ → Finset α)
    (r L : ℕ) (hunif : ∀ a ∈ F, (T a).card = r)
    (hpair : ∀ z : Finset α, z.card = 2 → (F.filter (fun a => z ⊆ T a)).card ≤ L) :
    ∃ S ⊆ F, (∀ a ∈ S, ∀ b ∈ S, a ≠ b → (T a ∩ T b).card < 2) ∧
      F.card ≤ S.card * (1 + (L - 1) * r.choose 2) := by
  classical
  let good (S : Finset ρ) := ∀ a ∈ S, ∀ b ∈ S, a ≠ b → (T a ∩ T b).card < 2
  let A := F.powerset.filter good
  have hem : (∅ : Finset ρ) ∈ A := by simp [A, good]
  obtain ⟨S, hS, hmax⟩ := A.exists_max_image Finset.card ⟨_, hem⟩
  obtain ⟨hsF, hgood⟩ := Finset.mem_filter.mp hS
  have hsub := Finset.mem_powerset.mp hsF
  let bag (a : ρ) (z : Finset α) := (F.filter (fun b => z ⊆ T b)).erase a
  let near (a : ρ) := insert a (((T a).powersetCard 2).biUnion (bag a))
  have hsize (a : ρ) (ha : a ∈ S) : (near a).card ≤ 1 + (L - 1) * r.choose 2 := by
    have hz (z : Finset α) (hz : z ∈ (T a).powersetCard 2) : (bag a z).card ≤ L - 1 := by
      obtain ⟨hs, hc⟩ := Finset.mem_powersetCard.mp hz
      have ham : a ∈ F.filter (fun b => z ⊆ T b) := Finset.mem_filter.mpr ⟨hsub ha, hs⟩
      dsimp [bag]
      rw [Finset.card_erase_of_mem ham]
      exact Nat.sub_le_sub_right (hpair z hc) 1
    have hsum := Finset.sum_le_sum hz
    simp only [Finset.sum_const, Finset.card_powersetCard, hunif a (hsub ha), smul_eq_mul] at hsum
    have hcount : (((T a).powersetCard 2).biUnion (bag a)).card ≤ _ := Finset.card_biUnion_le
    have hins := Finset.card_insert_le a (((T a).powersetCard 2).biUnion (bag a))
    dsimp [near]
    rw [Nat.mul_comm (L - 1)]
    omega
  have hcov : F ⊆ S.biUnion near := by
    intro b hb
    by_cases hbS : b ∈ S
    · exact Finset.mem_biUnion.mpr ⟨b, hbS, Finset.mem_insert_self ..⟩
    · have hex : ∃ a ∈ S, 2 ≤ (T a ∩ T b).card := by
        by_contra! hn
        have hg : good (insert b S) := by
          intro x hx y hy hxy
          rcases Finset.mem_insert.mp hx with hx' | hx'
          · subst x
            rcases Finset.mem_insert.mp hy with hy' | hy'
            · exact (hxy hy'.symm).elim
            · simpa only [Finset.inter_comm] using hn y hy'
          · rcases Finset.mem_insert.mp hy with hy' | hy'
            · subst y
              exact hn x hx'
            · exact hgood x hx' y hy' hxy
        have hi : insert b S ∈ A := Finset.mem_filter.mpr
          ⟨Finset.mem_powerset.mpr (Finset.insert_subset hb hsub), hg⟩
        have h := hmax _ hi
        rw [Finset.card_insert_of_notMem hbS] at h
        omega
      obtain ⟨a, ha, hc⟩ := hex
      obtain ⟨z, hz, hz2⟩ := Finset.exists_subset_card_eq hc
      have hza : z ⊆ T a := fun x hx => (Finset.mem_inter.mp (hz hx)).1
      have hzb : z ⊆ T b := fun x hx => (Finset.mem_inter.mp (hz hx)).2
      have hba : b ≠ a := fun h => hbS (h ▸ ha)
      exact Finset.mem_biUnion.mpr ⟨a, ha, Finset.mem_insert_of_mem (Finset.mem_biUnion.mpr
        ⟨z, Finset.mem_powersetCard.mpr ⟨hza, hz2⟩, Finset.mem_erase.mpr
          ⟨hba, Finset.mem_filter.mpr ⟨hb, hzb⟩⟩⟩)⟩
  refine ⟨S, hsub, hgood, ?_⟩
  calc F.card ≤ (S.biUnion near).card := Finset.card_le_card hcov
    _ ≤ ∑ a ∈ S, (near a).card := Finset.card_biUnion_le
    _ ≤ ∑ _a ∈ S, (1 + (L - 1) * r.choose 2) := Finset.sum_le_sum hsize
    _ = _ := by simp [smul_eq_mul]

/-- 笔记 35.2 的点对版本。迹重门槛取两范围公共点至多一个时的值，计入抽取损失。 -/
theorem axis_ellipses_vertex_pair_codegree_bound (L r ψ D : ℕ)
    (P : Finset (ℝ × ℝ)) (F : Finset (SemiAxisEllipse2 ℝ))
    (henv : ∀ (k : ℕ) (s : List (Fin k)), k ≤ F.card → NoAdjDup s →
      (∀ a b : Fin k, a ≠ b → ¬ IsScatteredSubseq (altTwoList a b 16) s) → s.length ≤ ψ * k)
    (hP : P.card ≤ 2 * 2 ^ D) (hr : 4 * (2 * D * (ψ + 1) + 1) ≤ r)
    (hunif : ∀ e ∈ F, (P.filter e.contains).card = r)
    (hpair : ∀ z : Finset (ℝ × ℝ), z.card = 2 →
      (F.filter (fun e => z ⊆ P.filter e.contains)).card ≤ L) :
    r * F.card ≤ (2 * D * P.card) * (1 + (L - 1) * r.choose 2) := by
  classical
  obtain ⟨S, hS, hlin, hsize⟩ := vertex_pair_codegree_extract F
    (fun e => P.filter e.contains) r L hunif hpair
  have hfree : IsKt2FreeOn SemiAxisEllipse2.contains P 2 S := by
    intro a ha b hb hne
    have he : P.filter (fun x => a.contains x ∧ b.contains x) =
        (P.filter a.contains) ∩ (P.filter b.contains) := by ext x; simp; tauto
    rw [he]
    exact hlin a ha b hb hne
  have h := general_axis_ellipses_universal_codegree_collapse 1 r ψ D P S
    (fun k s hk => henv k s (hk.trans (Finset.card_le_card hS))) hP hfree
    (fun e he => (hunif e (hS he)).ge) hr
  calc r * F.card ≤ r * (S.card * (1 + (L - 1) * r.choose 2)) :=
        Nat.mul_le_mul_left _ hsize
    _ = (r * S.card) * (1 + (L - 1) * r.choose 2) := (Nat.mul_assoc ..).symm
    _ ≤ _ := Nat.mul_le_mul_right _ h

end
end EpsNets3D
