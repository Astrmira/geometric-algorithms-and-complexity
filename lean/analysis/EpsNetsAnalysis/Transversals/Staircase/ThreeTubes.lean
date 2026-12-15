module

public import EpsNetsAnalysis.Transversals.Staircase.CoreTubes

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

variable {E G I : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
    [NormedAddCommGroup G] [InnerProductSpace ℝ G] [FiniteDimensional ℝ G]
    {X : I → E} {V : I → G} {w B σ s : ℝ} {a b c d e : I}

-- 对每个标号集给出一条闭管，或以三个输入点为心的闭球。重合的端点代表单点。
theorem three_tubes [Fintype I] [Nonempty I] (H : Evaluates X V B)
    (hrank : NearSpace V 3 σ) (hσ : 0 ≤ σ) (hB : 0 ≤ B) (hw : 0 ≤ w)
    (had : 30*B*σ ≤ w^2) :
    (∃ a b, ∀ i, ht X i a b ≤ w) ∨
      (∃ a b c, ∀ i, ‖X i-X a‖ ≤ w ∨ ‖X i-X b‖ ≤ w ∨ ‖X i-X c‖ ≤ w) := by
  obtain ⟨a,b,c,hm,hh⟩ := peak X
  by_cases hl : ht X c a b ≤ w
  · exact Or.inl ⟨a,b,fun i => (hh i).trans hl⟩
  have hc := lt_of_not_ge hl
  obtain ⟨ha,hb⟩ := both_ends hw hc hm
  refine Or.inr ⟨a,b,c,?_⟩
  intro d
  by_contra! hg
  obtain ⟨hda,hdb,hdc⟩ := hg
  apply impossible_set H hrank ![a,b,c,d] (by decide) (by decide) hσ hB had
  intro k
  fin_cases k
  · rw [norm_sub_rev] at hda
    exact ⟨b,c,d,d,single_sixth (a:=a) (b:=b) (c:=c) hw (by linarith) hda,by intro i hi; fin_cases i <;> first | exact (hi rfl).elim | simp⟩
  · rw [norm_sub_rev] at hdb
    exact ⟨a,c,d,d,single_sixth (a:=b) (b:=a) (c:=c) hw (by linarith) hdb,by intro i hi; fin_cases i <;> first | exact (hi rfl).elim | simp⟩
  · rw [norm_sub_rev] at hdc
    exact ⟨a,b,d,d,single_sixth (a:=c) (b:=a) (c:=b) hw (by linarith) hdc,by intro i hi; fin_cases i <;> first | exact (hi rfl).elim | simp⟩
  · rcases tall_triple hw hc hm d with h|h|h
    · exact ⟨a,b,c,c,single_sixth hw h hdc,by intro i hi; fin_cases i <;> first | exact (hi rfl).elim | simp⟩
    · exact ⟨a,c,b,b,single_sixth hw h hdb,by intro i hi; fin_cases i <;> first | exact (hi rfl).elim | simp⟩
    · exact ⟨b,c,a,a,single_sixth hw h hda,by intro i hi; fin_cases i <;> first | exact (hi rfl).elim | simp⟩

end
end EpsNets3D.Transversals.Staircase
