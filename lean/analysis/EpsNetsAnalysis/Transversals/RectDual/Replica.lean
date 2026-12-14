module

public import EpsNetsAnalysis.Transversals.Rows.Actual
public import EpsNetsAnalysis.Transversals.Rows.Resolution
public import EpsNetsAnalysis.Transversals.Grid.Sizes

@[expose] public section

namespace EpsNets3D.Transversals.RectDual
noncomputable section
open scoped Classical
open Finset

open BinaryGrid Multi Real
variable {α ρ : Type} {R : ρ → α → Prop} {N r m n d k : ℕ} {t : ℝ}


abbrev Rect := {R : Set Point // AxisRect R}
def test (q : Point) (u : Rect) := q ∈ u.val

def shift (n : ℕ) : ℝ := 1/(n+2:ℝ)
def start (a d : ℕ) : ℝ := (2*a*2^d : ℕ)
def finish (a d : ℕ) : ℝ := ((2*a+1)*2^d : ℕ) - (1/2:ℝ)
def segment (a d n : ℕ) := Set.Icc (start a d - shift n) (finish a d)

theorem shift_range (n : ℕ) : 0 < shift n ∧ shift n < 1 := by
  unfold shift
  exact ⟨by positivity,(div_lt_one (by positivity)).mpr (by linarith [Nat.cast_nonneg (α:=ℝ) n])⟩

theorem shift_inj : Function.Injective shift := by
  intro i j e
  unfold shift at e
  rw [div_eq_div_iff (by positivity) (by positivity)] at e
  exact_mod_cast (show (i:ℝ)=j by linarith)

theorem segment_left (a d n : ℕ) : start a d - shift n ∈ segment a d n := by
  have h : ((2*a*2^d:ℕ):ℝ)+1 ≤ ((2*a+1)*2^d:ℕ) := by
    exact_mod_cast (by rw [add_mul,one_mul];exact Nat.add_le_add_left (by positivity : 0 < (2:ℕ)^d) _ :
      2*a*2^d+1 ≤ (2*a+1)*(2:ℕ)^d)
  exact ⟨le_rfl,by unfold start finish;linarith [(shift_range n).1]⟩

theorem inside (a d n x : ℕ) : (x:ℝ) ∈ segment a d n ↔ x/2^d=2*a := by
  have p : 0 < (2:ℕ)^d := by positivity
  obtain ⟨q,r⟩ := shift_range n
  simp only [segment,Set.mem_Icc,start,finish]
  constructor
  · rintro ⟨l,u⟩
    apply Nat.div_eq_of_lt_le
    · have t : ((2*a*2^d:ℕ):ℝ) < x+1 := by linarith
      have : 2*a*(2:ℕ)^d < x+1 := by exact_mod_cast t
      omega
    have t : (x:ℝ) < ((2*a+1)*2^d:ℕ) := by linarith
    exact_mod_cast t
  intro e
  have u : x+1 ≤ (2*a+1)*(2:ℕ)^d := (Nat.div_lt_iff_lt_mul p).mp (by omega)
  have l : 2*a*(2:ℕ)^d ≤ x := (Nat.le_div_iff_mul_le p).mp e.ge
  constructor
  · linarith only [q,show ((2*a*2^d:ℕ):ℝ) ≤ x by exact_mod_cast l]
  linarith only [show (x:ℝ)+1 ≤ ((2*a+1)*2^d:ℕ) by exact_mod_cast u]

def replica (d : ℕ) (z : Label × ℕ) : Rect :=
  ⟨segment z.1.2.1 z.1.1 z.2 ×ˢ segment z.1.2.2 (d-z.1.1) 0,rect_product
    (by unfold segment;infer_instance) (by unfold segment;infer_instance)⟩

def sample (q : Cell) : Point := (q.1,q.2)

theorem replica_iff (d : ℕ) (z : Label × ℕ) (q : Cell) :
    test (sample q) (replica d z) ↔ hit d q z.1 := by
  simp [test,sample,replica,inside,hit]

theorem injective (d t : ℕ) :
    Set.InjOn (replica d) ↑(labels d ×ˢ range t) := by
  rintro ⟨i,k⟩ a ⟨j,l⟩ b e
  have v : i=j := by
    apply separated (mem_product.mp a).1 (mem_product.mp b).1
    intro q _
    exact (replica_iff d (i,k) q).symm.trans
      ((iff_of_eq (congrArg (test (sample q)) e)).trans (replica_iff d (j,l) q))
  subst j
  let z := fun n => (start i.2.1 i.1-shift n,start i.2.2 (d-i.1)-shift 0)
  have u (n) : test (z n) (replica d (i,n)) := ⟨segment_left ..,segment_left ..⟩
  have m := u k
  have n := u l
  rw [e] at m
  rw [←e] at n
  have r : start i.2.1 i.1-shift l ≤ start i.2.1 i.1-shift k := m.1.1
  have s : start i.2.1 i.1-shift k ≤ start i.2.1 i.1-shift l := n.1.1
  exact Prod.ext rfl (shift_inj (by change shift k=shift l;linarith))


end
end EpsNets3D.Transversals.RectDual
