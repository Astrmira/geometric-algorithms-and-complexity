module

public import EpsNetsAnalysis.Transversals.Remaining.BandShield

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

variable {M t : ℕ} [NeZero M] [NeZero t]

def RowTests (M t : ℕ) (z h : ℝ) := ∀ i : Fin M,
  Test (t:=t) h z (fun u => u.1 = i)
def PairTests (M t : ℕ) (z h : ℝ) := ∀ i j : Fin M, ∀ l u v w : Fin t,
  i ≠ j → l ≤ u → v ≤ w → Test h z (Both i j l u v w)

def StopsAll (M t : ℕ) [NeZero t] (z h : ℝ) :=
  ∀ i j k : Fin M, ∀ a b : Fin t, i < j → k ≠ i → (k < j ∨ k = j ∧ 0 < b) →
    0 < a → a < lastC t → ∀ S : ℝ, 0 < S → Stops (imagePt M t z h S) i j k a b

omit [NeZero M] [NeZero t] in
theorem rows_near : Near (RowTests M t) := by
  unfold RowTests
  apply near_all
  intro i
  unfold Near
  exact (isolate_test (t:=t) i).mono fun _ p => p.vary

omit [NeZero M] [NeZero t] in
theorem pairs_near : Near (PairTests M t) := by
  unfold PairTests
  iterate 6 apply near_all;intro
  iterate 3 apply near_imp;intro
  rename_i i j l u v w s p b
  unfold Near
  exact (pair_test i j l u v w s p b).mono fun _ a => a.vary

theorem shields_near : Near (StopsAll M t) := by
  unfold StopsAll
  iterate 5 apply near_all;intro
  iterate 5 apply near_imp;intro
  exact stops_generic _ _ _ _ _ ‹_› ‹_› ‹_› ‹_› ‹_›

def Quiet (F : Index M t → Pt) (B : Ball) :=
  ∀ i : Fin M, i ≠ lastC M → ¬ B.contains (F (i,0)) ∧ ¬ B.contains (F (i,lastC t))

theorem other {i j : Fin M} (hM : 3 ≤ M) (x : i < j) (p : j = lastC M) :
    ∃ k : Fin M, k < j ∧ k ≠ i := by
  subst j
  by_cases e : i.val = 0
  · refine ⟨⟨1,by omega⟩,show 1 < M-1 by omega,fun f => ?_⟩
    have g : 1 = i.val := congrArg Fin.val f
    omega
  exact ⟨0,show 0 < M-1 by omega,fun h => e (congrArg Fin.val h.symm)⟩

theorem one_row {S z h : ℝ} (s : 0 < S) (hM : 3 ≤ M) (q : StopsAll M t z h)
    (B : Ball) (p : Quiet (imagePt M t z h S) B)
    {i j : Fin M} {a b : Fin t} (u : i < j)
    (x : B.contains (imagePt M t z h S (i,a))) (y : B.contains (imagePt M t z h S (j,b))) :
    False := by
  obtain ⟨o,v⟩ := p i (ne_of_lt (u.trans_le (to_last j)))
  have a1 := lt_of_le_of_ne (Fin.zero_le a) (show (0:Fin t) ≠ a from fun h => o (h.symm ▸ x))
  have a2 := lt_of_le_of_ne (to_last a) (show a ≠ lastC t from fun h => v (h ▸ x))
  by_cases e : j = lastC M
  · obtain ⟨k,f,g⟩ := other hM u e
    exact q i j k a b u g (.inl f) a1 a2 S s B x y o v (p k (ne_of_lt (f.trans_le (to_last j)))).1
  have b1 := lt_of_le_of_ne (Fin.zero_le b) (show (0:Fin t) ≠ b from fun h => (p j e).1 (h.symm ▸ y))
  exact q i j j a b u u.ne' (.inr ⟨rfl,b1⟩) a1 a2 S s B x y o v (p j e).1

end
end EpsNets3D.Transversals.Bands
