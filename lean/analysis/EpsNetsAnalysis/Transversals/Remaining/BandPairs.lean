module

public import EpsNetsAnalysis.Transversals.Remaining.BandBoard
public import EpsNetsAnalysis.Transversals.Remaining.BandCut

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

variable {M t : ℕ}

theorem pair_test (i j : Fin M) (l u v w : Fin t) (h : i ≠ j) (a : l ≤ u) (b : v ≤ w) :
    ∀ᶠ d in 𝓝[>] (0:ℝ), Test 0 d (Both i j l u v w) := by
  let f := cut (K0 M) i.val j.val l.val u.val v.val w.val
  have T : ∀ᶠ d in 𝓝[>] (0:ℝ), ∀ s : Index M t,
      Strict (Both i j l u v w s) (value 0 (f d) (base d s)) := by
    apply eventually_all.mpr
    intro s
    by_cases x : s.1 = i
    · simp only [Both,base,x,h,false_and,or_false,true_and]
      exact cut_first (a:=s.2.val) (ct h) (coefficient h) (l:=l.val) (u:=u.val) a _ _
    by_cases y : s.1 = j
    · simp only [Both,base,y,Ne.symm h,false_and,false_or,true_and]
      unfold f
      simp_rw [cut_swap (K0 M) i.val j.val]
      exact cut_first (a:=s.2.val) (ct h.symm) (coefficient h.symm) (l:=v.val) (u:=w.val) b _ _
    have e : ¬ Both i j l u v w s := by simp [Both,x,y]
    simp [Strict,e]
    exact cut_miss (K:=K0 M) (ct x) (ct y) l.val u.val v.val w.val s.2.val
  exact T.mono fun d p => ⟨f d,p⟩

theorem Test.vary {P : Index M t → Prop} {d : ℝ} (x : Test 0 d P) :
    ∀ᶠ h in 𝓝[>] (0:ℝ), Test h d P := by
  obtain ⟨L,p⟩ := x
  have a : ∀ᶠ h in 𝓝[>] (0:ℝ), ∀ u : Index M t, Strict (P u) (value h L (base d u)) := by
    apply eventually_all.mpr
    intro u
    apply Strict.later
    · exact p u
    · unfold value q;fun_prop
  exact a.mono fun h s => ⟨L,s⟩

def Plays {M t : ℕ} (F : Index M t → Pt) (P : Index M t → Prop) :=
  ∃ B : Ball, ∀ u, B.contains (F u) ↔ P u

theorem Test.play {P : Index M t → Prop} {d h S : ℝ} (x : Test h d P)
    (s : 0 < S) (a : 0 < h) (z : ∃ u, P u) : Plays (stretch S h ∘ base d) P := by
  obtain ⟨L,p⟩ := x
  obtain ⟨u,b⟩ := z
  obtain ⟨B,t⟩ := to_ball s a L ((p u).1 b)
  exact ⟨B,fun v => (t _).trans (p v).iff⟩

end
end EpsNets3D.Transversals.Bands
