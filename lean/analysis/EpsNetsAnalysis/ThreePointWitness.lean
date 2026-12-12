/-
  A fifteen-site witness for the three-point ball problem. The table is
  computed by the kernel using arbitrary-precision natural numbers.
  See notes 39 and 52 for the geometric statement and verification details.
-/
module

public import EpsNetsAnalysis.FiniteBallTables

@[expose] public section

namespace EpsNets3D.ThreePointWitness
open Finset EpsNets3D.FiniteBallTables

/-! ## The small integer certificate -/

private def points : List IntPt3 := [
    (22, -7, -19),
    (-19, 5, 2),
    (-8, -26, 31),
    (21, 6, 15),
    (15, -11, -16),
    (4, -16, 5),
    (36, 4, 27),
    (2, 7, 4),
    (-9, 10, 1),
    (5, 7, 7),
    (-35, 25, -16),
    (15, 6, 12),
    (7, -14, -4),
    (23, -9, -35),
    (8, -5, 5)]

private def balls : List ScaledBall3 := [
    (1, 131, -186, 16, 45148),
    (1, 134, -117, 44, 28618),
    (2, 358, -530, 30, 369490),
    (1, 27, 0, -4, 434),
    (6, 265, 583, -232, 422244),
    (1, 35, -18, 5, 885),
    (1, 50, 6, -11, 1534),
    (1, 26, -3, -1, 367),
    (1, 43, -13, 0, 1068),
    (1, 18, 7, -8, 398),
    (1, 24, 1, -4, 371),
    (1, 18, 0, -4, 295),
    (1, 48, -33, 11, 2263),
    (3, 111, -69, 20, 10271),
    (1, 38, -22, 6, 1129),
    (1, 55, 0, -10, 1751),
    (1, 7, 12, -17, 592),
    (1, 28, 72, -36, 6580),
    (1, 25, 23, -17, 1231),
    (2, -4, 40, -64, 5898),
    (1, 0, 16, -31, 1174),
    (1, 18, 7, -7, 374),
    (1, 17, 4, -6, 325),
    (1, -4, 16, -38, 1570),
    (2, 62, 46, -34, 5650),
    (1, 20, 0, -3, 312),
    (2, -23, -10, 40, 2335),
    (2, -24, -10, 40, 2382),
    (1, -10, -5, 21, 569),
    (1, -51, -23, 0, 2836),
    (1, -20, 0, 69, 4516),
    (1, -85, -88, -46, 15705),
    (1, -45, 97, 143, 29025),
    (1, -8, -8, -14, 548),
    (1, -13, -3, -33, 1338),
    (1, -10, -5, 15, 419),
    (1, -8, -6, 0, 275),
    (1, -10, -5, 20, 543),
    (1, -43, -26, -14, 2673),
    (1, -8, -7, 0, 287),
    (1, -74, 165, 202, 68648),
    (3, -121, 257, 388, 208587),
    (1, -8, -3, 13, 310),
    (1, -8, -5, 7, 261),
    (1, -7, -5, -4, 284),
    (2, -15, -11, 4, 1000),
    (5, -45, -24, 95, 12128),
    (1, -23, -11, -32, 1698),
    (1, -18, 1, -40, 1807),
    (1, -80, -91, -76, 19023),
    (1, 12, -13, 29, 652),
    (2, 22, -24, 56, 2374),
    (1, 129, -181, 17, 42992),
    (2, 106, -424, -60, 168166),
    (1, 78, -216, -20, 46100),
    (1, -280, -328, -164, 206563),
    (2, 0, -18, 70, 3918),
    (25, -886, 1822, 2849, 10883093),
    (1, -120, 226, 310, 153904),
    (1, -9, -1, 67, 3651),
    (1, 208, -300, 21, 122043),
    (1, -5, -1, 27, 659),
    (1, -15, 20, 50, 2538),
    (7, -246, 505, 792, 838942),
    (1, -154, -175, -106, 62287),
    (1, -334, -416, -265, 346002),
    (1, 1, -6, 26, 541),
    (1, 2, -221, -57, 45871),
    (3, 75, -21, 2, 3548),
    (2, 42, -32, 48, 2602),
    (1, 15, -14, 28, 657),
    (2, 68, -42, 18, 3790),
    (1, 36, -20, 7, 1005),
    (1, 86, 94, -36, 14582),
    (1, 34, -13, 6, 749),
    (1, 42, 107, -34, 13045),
    (1, 38, 75, -30, 7079),
    (1, 10, 115, 30, 12228),
    (2, 0, 224, 102, 51942),
    (1, 25, 111, 0, 11267),
    (1, 17, 6, 1, 215),
    (1, 25, 112, 1, 11459),
    (1, 47, 107, -42, 14133),
    (2, 92, 198, -78, 48846),
    (1, 56, -55, 9, 4243),
    (1, 0, -9, -10, 297),
    (1, 96, -167, -3, 31330),
    (2, 97, -85, 16, 10764),
    (1, 0, 2, -14, 401),
    (1, 4, 4, -12, 372),
    (1, 8, 1, -9, 246),
    (1, -6, 12, -30, 1224),
    (1, -8, 0, -30, 1068),
    (1, 15, 1, -5, 283),
    (1, 18, 0, -3, 308),
    (2, -16, -4, -60, 4182),
    (1, 36, -23, 8, 1102),
    (1, -1, -4, 1, 187),
    (1, -7, -6, 0, 263),
    (1, 4, -5, 6, 149),
    (1, -121, -145, -102, 43717),
    (1, 12, -5, 5, 186),
    (2, -2, -380, -106, 134662),
    (1, -36, 80, 116, 18892),
    (2, -66, 156, 222, 69202),
    (2, -60, 128, 208, 55542),
    (1, 213, 443, -136, 250631),
    (1, -9, 35, -1, 1005),
    (1, 0, 0, -9, 283),
    (2, 34, 105, -70, 15279),
    (2, 46, 178, -28, 29958),
    (1, 7, 9, 0, 219),
    (2, 80, 188, -78, 43658),
    (2, 86, 207, -74, 50767),
    (1, 44, 98, -39, 11907),
    (1, 0, -4, 0, 175),
    (2, -18, 50, 78, 6678),
    (1, -3, 17, -32, 1362),
    (1, -5, -5, -6, 291),
    (1, 22, 103, 0, 9606),
    (1, 10, -3, 0, 177),
    (1, 14, -2, 0, 210)]

private theorem checked :
    points.Nodup ∧ points.length = 15 ∧
    balls.all (fun b => decide (valid points b 3)) = true ∧
    certifies points balls 5 0 := by
  decide +kernel

noncomputable section
open scoped Classical

/-- One real fifteen-site sample has a three-point ball trace in every
subset of at least five sites. The trace is taken in the full sample. -/
theorem fifteen_site_obstruction :
    ∃ P : Finset (ℝ × ℝ × ℝ), P.card = 15 ∧
      ∀ A ⊆ P, 5 ≤ A.card → ∃ B : ContinuousBall3 ℝ,
        (P.filter B.contains).card = 3 ∧ P.filter B.contains ⊆ A := by
  obtain ⟨hn, hc, hv, ht⟩ := checked
  refine ⟨sites points, (card_sites hn).trans hc, ?_⟩
  intro A hA h5
  rw [← omitted_length hn A hA] at h5
  rcases trace_or_exception ht (flags A) h5 with ⟨b, hb, hsub⟩ | bad
  · exact realize hn A (of_decide_eq_true (List.all_eq_true.mp hv b hb)) hsub
  · simp at bad

/-- In every size n from 5 through 15, at least n-4 choices can be
necessary to meet all the balls with at least three sample sites. -/
theorem three_point_lower_bound (n : ℕ) (lo : 5 ≤ n) (hi : n ≤ 15) :
    ∃ Q : Finset (ℝ × ℝ × ℝ), Q.card = n ∧
      ∀ S ⊆ Q, S.card < n - 4 → ∃ B : ContinuousBall3 ℝ,
        (Q.filter B.contains).card = 3 ∧ Disjoint S (Q.filter B.contains) := by
  obtain ⟨P, hp, all⟩ := fifteen_site_obstruction
  obtain ⟨Q, hQ, hn⟩ := Finset.exists_subset_card_eq (s := P) (by omega : n ≤ P.card)
  refine ⟨Q, hn, ?_⟩
  intro S hS hsmall
  have ha : 5 ≤ (Q \ S).card := by rw [card_sdiff_of_subset hS]; omega
  obtain ⟨B, hc, hsub⟩ := all (Q \ S) (sdiff_subset.trans hQ) ha
  have he : Q.filter B.contains = P.filter B.contains := by
    apply Subset.antisymm
    · exact filter_subset_filter _ hQ
    · intro p hp'
      exact mem_filter.mpr ⟨(mem_sdiff.mp (hsub hp')).1, (mem_filter.mp hp').2⟩
  refine ⟨B, by rw [he]; exact hc, ?_⟩
  rw [he, disjoint_left]
  intro p hs ht
  exact (mem_sdiff.mp (hsub ht)).2 hs

end
end EpsNets3D.ThreePointWitness
